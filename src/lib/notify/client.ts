import type { NotificationRequestEvent } from "./types";

export type SendNotificationResponse = {
  ok: boolean;
  error?: string;
};

/**
 * Клиентский помощник для отправки события в /api/notify.
 * Используйте его в формах и других клиентских компонентах.
 */
export async function sendNotification(
  event: NotificationRequestEvent,
  options?: { headers?: Record<string, string> },
): Promise<SendNotificationResponse> {
  try {
    const res = await fetch("/api/notify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      body: JSON.stringify(event),
    });

    const data = (await res.json().catch(() => null)) as
      | SendNotificationResponse
      | null;

    if (!data) {
      return { ok: false, error: res.ok ? "server" : `http_${res.status}` };
    }

    return data;
  } catch {
    return { ok: false, error: "server" };
  }
}
