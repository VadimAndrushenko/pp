import { getTelegramConfig } from "../config";
import type {
  ChannelResult,
  NotificationChannel,
  RenderedNotification,
} from "../types";

const TELEGRAM_TIMEOUT_MS = 10_000;

async function sendToChat(
  token: string,
  chatId: string,
  text: string,
): Promise<ChannelResult> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
    });

    let payload: { ok?: boolean; description?: string } | null = null;
    try {
      payload = (await res.json()) as { ok?: boolean; description?: string };
    } catch {
      // тело ответа не JSON — оставляем HTTP-статус
    }

    if (res.ok && payload?.ok !== false) {
      return { channel: "telegram", ok: true };
    }

    return {
      channel: "telegram",
      ok: false,
      error: payload?.description ?? `HTTP ${res.status}`,
    };
  } catch (error) {
    return {
      channel: "telegram",
      ok: false,
      error: error instanceof Error ? error.message : "unknown error",
    };
  }
}

export const telegramChannel: NotificationChannel = {
  id: "telegram",

  isEnabled() {
    const { token, chatIds } = getTelegramConfig();
    return Boolean(token && chatIds.length > 0);
  },

  async send(message: RenderedNotification): Promise<ChannelResult> {
    const { token, chatIds } = getTelegramConfig();

    if (!token || chatIds.length === 0) {
      return { channel: "telegram", ok: false, error: "not_configured" };
    }

    const results = await Promise.all(
      chatIds.map((chatId) => sendToChat(token, chatId, message.text)),
    );

    const failed = results.filter((result) => !result.ok);

    if (failed.length === 0) {
      return { channel: "telegram", ok: true };
    }

    return {
      channel: "telegram",
      ok: failed.length < results.length,
      error:
        failed
          .map((result) => result.error)
          .filter(Boolean)
          .join("; ") || "delivery_failed",
    };
  },
};
