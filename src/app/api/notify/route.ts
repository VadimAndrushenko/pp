import { NextResponse } from "next/server";
import { notify } from "@/lib/notify";
import { getNotifySecret, rateLimitConfig } from "@/lib/notify/config";
import { getClientIp, rateLimit } from "@/lib/notify/rate-limit";
import type { NotificationEvent, OrderItemData } from "@/lib/notify/types";
import { getLocale } from "@/i18n/config";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 64 * 1024;

type ApiError =
  | "validation"
  | "rate_limit"
  | "telegram"
  | "forbidden"
  | "server";

const errorResponse = (
  error: ApiError,
  status: number,
  headers?: Record<string, string>,
) => NextResponse.json({ ok: false, error }, { status, headers });

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getAllowedOrigins(request: Request): Set<string> {
  const allowed = new Set<string>();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? process.env.NEXT_PUBLIC_SERVER_URL;

  if (siteUrl) {
    try {
      allowed.add(new URL(siteUrl).origin);
    } catch {
      // некорректный URL в env — просто пропускаем
    }
  }

  try {
    allowed.add(new URL(request.url).origin);
  } catch {
    // ignore
  }

  if (process.env.NODE_ENV !== "production") {
    allowed.add("http://localhost:3000");
    allowed.add("http://127.0.0.1:3000");
  }

  return allowed;
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  return getAllowedOrigins(request).has(origin);
}

const str = (value: unknown, max: number): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const optionalStr = (value: unknown, max: number): string | undefined => {
  const result = str(value, max);
  return result || undefined;
};

function parseItems(value: unknown): OrderItemData[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 100) {
    return null;
  }

  const items: OrderItemData[] = [];

  for (const raw of value) {
    if (!isRecord(raw)) return null;

    const name = str(raw.name, 200);
    const quantity = Number(raw.quantity);
    const price = Number(raw.price);
    const original = Number(raw.original);

    if (!name) return null;
    if (!Number.isFinite(quantity) || quantity <= 0 || !Number.isInteger(quantity)) {
      return null;
    }
    if (!Number.isFinite(price) || price < 0) return null;
    if (!Number.isFinite(original) || original < 0) return null;

    let discount: number | undefined;
    if (raw.discount !== undefined && raw.discount !== null) {
      discount = Number(raw.discount);
      if (!Number.isFinite(discount) || discount < 0) return null;
    }

    items.push({
      name,
      quantity,
      price,
      original,
      discount,
      outOfStock: raw.outOfStock === true,
    });
  }

  return items;
}

function buildEvent(
  body: unknown,
  request: Request,
):
  | { ok: true; event: NotificationEvent }
  | { ok: false; error: ApiError; status: number } {
  if (!isRecord(body) || typeof body.type !== "string") {
    return { ok: false, error: "validation", status: 400 };
  }

  if (body.type === "contact_request") {
    if (!isRecord(body.data)) {
      return { ok: false, error: "validation", status: 400 };
    }

    const data = body.data;
    const name = str(data.name, 120);
    const contact = str(data.contact, 200);

    if (!name || contact.length < 3) {
      return { ok: false, error: "validation", status: 400 };
    }

    return {
      ok: true,
      event: {
        type: "contact_request",
        data: {
          title: str(data.title, 120) || "Заявка с сайта",
          name,
          contact,
          date: optionalStr(data.date, 40),
          time: optionalStr(data.time, 40),
          message: optionalStr(data.message, 2000),
          locale: getLocale(typeof data.locale === "string" ? data.locale : null),
        },
      },
    };
  }

  if (body.type === "booking_request") {
    if (!isRecord(body.data)) {
      return { ok: false, error: "validation", status: 400 };
    }

    const data = body.data;
    const name = str(data.name, 120);
    const contact = str(data.contact, 200);
    const date = str(data.date, 40);
    const time = str(data.time, 40);
    const guests = str(data.guests, 20);

    if (!name || contact.length < 3 || !date || !time || !guests) {
      return { ok: false, error: "validation", status: 400 };
    }

    return {
      ok: true,
      event: {
        type: "booking_request",
        data: {
          name,
          contact,
          date,
          time,
          guests,
          zone: str(data.zone, 80),
          occasion: str(data.occasion, 80),
          comment: optionalStr(data.comment, 2000),
          locale: getLocale(typeof data.locale === "string" ? data.locale : null),
        },
      },
    };
  }

  if (body.type === "order_request") {
    if (!isRecord(body.data)) {
      return { ok: false, error: "validation", status: 400 };
    }

    const data = body.data;
    const name = str(data.name, 120);
    const address = str(data.address, 500);
    const contactMethod = str(data.contactMethod, 40) || "Контакт";
    const contact = str(data.contact, 200);
    const items = parseItems(data.items);
    const deliveryFee = Number(data.deliveryFee);
    const total = Number(data.total);

    if (!name || address.length < 5 || contact.length < 3 || !items) {
      return { ok: false, error: "validation", status: 400 };
    }

    if (
      !Number.isFinite(deliveryFee) ||
      deliveryFee < 0 ||
      !Number.isFinite(total) ||
      total < 0
    ) {
      return { ok: false, error: "validation", status: 400 };
    }

    return {
      ok: true,
      event: {
        type: "order_request",
        data: {
          name,
          address,
          contactMethod,
          contact,
          comment: optionalStr(data.comment, 2000),
          items,
          deliveryFee,
          total,
          locale: getLocale(typeof data.locale === "string" ? data.locale : null),
        },
      },
    };
  }

  if (body.type === "custom") {
    const secret = getNotifySecret();
    if (!secret || request.headers.get("x-notify-secret") !== secret) {
      return { ok: false, error: "forbidden", status: 403 };
    }

    if (
      !isRecord(body.data) ||
      typeof body.data.title !== "string" ||
      !body.data.title.trim()
    ) {
      return { ok: false, error: "validation", status: 400 };
    }

    const lines = Array.isArray(body.data.lines)
      ? body.data.lines
          .filter((line): line is string => typeof line === "string")
          .slice(0, 100)
      : undefined;

    return {
      ok: true,
      event: {
        type: "custom",
        data: { title: body.data.title.trim(), lines },
      },
    };
  }

  return { ok: false, error: "validation", status: 400 };
}

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) {
      return errorResponse("forbidden", 403);
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > MAX_BODY_BYTES) {
      return errorResponse("validation", 413);
    }

    const ip = getClientIp(request);
    const limit = rateLimit(
      `notify:${ip}`,
      rateLimitConfig.limit,
      rateLimitConfig.windowMs,
    );

    if (!limit.allowed) {
      return errorResponse("rate_limit", 429, {
        "Retry-After": String(limit.retryAfter),
      });
    }

    const raw = await request.text();
    if (!raw || raw.length > MAX_BODY_BYTES) {
      return errorResponse("validation", 400);
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return errorResponse("validation", 400);
    }

    const parsed = buildEvent(body, request);
    if (!parsed.ok) {
      return errorResponse(parsed.error, parsed.status);
    }

    const result = await notify(parsed.event);
    if (!result.ok) {
      return errorResponse("telegram", 502);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/notify] error:", error);
    return errorResponse("server", 500);
  }
}
