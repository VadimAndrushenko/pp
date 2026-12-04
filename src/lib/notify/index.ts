// Server-only модуль: не импортировать из клиентских компонентов.
// Для клиента используйте "@/lib/notify/client".
import { telegramChannel } from "./channels/telegram";
import { renderNotification } from "./templates";
import type {
  ChannelResult,
  NotificationChannel,
  NotificationEvent,
  NotifyResult,
} from "./types";

const channels: NotificationChannel[] = [telegramChannel];

export async function notify(event: NotificationEvent): Promise<NotifyResult> {
  const message = renderNotification(event);
  const enabled = channels.filter((channel) => channel.isEnabled());

  if (enabled.length === 0) {
    console.error(
      "[notify] Нет включённых каналов. Проверьте TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_IDS.",
    );
    return { ok: false, results: [] };
  }

  const settled = await Promise.allSettled(
    enabled.map((channel) => channel.send(message)),
  );

  const results: ChannelResult[] = settled.map((item, index) => {
    const channel = enabled[index];

    if (item.status === "fulfilled") {
      if (!item.value.ok) {
        console.error(
          `[notify] ${channel.id}: ${item.value.error ?? "unknown error"}`,
        );
      }
      return item.value;
    }

    console.error(`[notify] ${channel.id}:`, item.reason);
    return {
      channel: channel.id,
      ok: false,
      error: item.reason instanceof Error ? item.reason.message : "unknown error",
    };
  });

  const ok = results.some((result) => result.ok);
  console.info(`[notify] event=${message.event} ok=${ok}`, results);

  return { ok, results };
}

export { renderNotification } from "./templates";
export type {
  BookingRequestData,
  ChannelResult,
  ContactRequestData,
  CustomNotificationData,
  NotificationChannel,
  NotificationEvent,
  NotificationRequestEvent,
  NotifyChannelId,
  NotifyResult,
  OrderItemData,
  OrderRequestData,
  RenderedNotification,
} from "./types";
