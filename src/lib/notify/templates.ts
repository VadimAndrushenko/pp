import type {
  BookingRequestData,
  ContactRequestData,
  CustomNotificationData,
  NotificationEvent,
  OrderRequestData,
  RenderedNotification,
} from "./types";
import { INTL_LOCALE, getLocale } from "@/i18n/config";

const formatDate = (locale?: string): string => {
  return new Date().toLocaleString(INTL_LOCALE[getLocale(locale)]);
};

const formatOrderDate = (): string => new Date().toLocaleString("de-DE");

function renderContactRequest(
  data: ContactRequestData,
): RenderedNotification {
  const title = (data.title || "Заявка с сайта").toUpperCase();
  const lines = [title, "", `Имя: ${data.name}`, `Контакт: ${data.contact}`];

  if (data.date) lines.push(`Дата: ${data.date}`);
  if (data.time) lines.push(`Время: ${data.time}`);
  if (data.message) lines.push(`Сообщение: ${data.message}`);
  lines.push("", formatDate(data.locale));

  return { event: "contact_request", title, text: lines.join("\n") };
}

function renderBookingRequest(
  data: BookingRequestData,
): RenderedNotification {
  const title = "БРОНИРОВАНИЕ СТОЛА";
  const lines = [
    title,
    "",
    `Имя: ${data.name}`,
    `Контакт: ${data.contact}`,
    `Дата: ${data.date}`,
    `Время: ${data.time}`,
    `Гостей: ${data.guests}`,
    `Зона: ${data.zone}`,
    `Повод: ${data.occasion}`,
  ];

  if (data.comment) lines.push(`Пожелания: ${data.comment}`);
  lines.push("", formatDate(data.locale));

  return { event: "booking_request", title, text: lines.join("\n") };
}

function renderOrderRequest(data: OrderRequestData): RenderedNotification {
  const title = "НОВЫЙ ЗАКАЗ";
  const lines = [
    title,
    "",
    `Имя: ${data.name}`,
    `Адрес доставки: ${data.address}`,
    `${data.contactMethod}: ${data.contact}`,
  ];

  if (data.comment) lines.push(`Комментарий: ${data.comment}`);

  lines.push("", "Состав заказа:");

  data.items.forEach((item, index) => {
    const total = (item.price * item.quantity).toLocaleString("de-DE");
    let line = `${index + 1}. ${item.name} ×${item.quantity} — ${total} VND`;

    if (item.discount) {
      const was = (item.original * item.quantity).toLocaleString("de-DE");
      line += ` (скидка ${item.discount}%, было ${was} VND)`;
    }

    if (item.outOfStock) line += " — ⚠ Временно отсутствует в наличии";
    lines.push(line);
  });

  lines.push(
    "",
    `Доставка: ${
      data.deliveryFee > 0
        ? `${data.deliveryFee.toLocaleString("de-DE")} VND`
        : "бесплатно"
    }`,
    `ИТОГО: ${data.total.toLocaleString("de-DE")} VND`,
    "",
    formatOrderDate(),
  );

  return { event: "order_request", title, text: lines.join("\n") };
}

function renderCustom(data: CustomNotificationData): RenderedNotification {
  const text = [data.title, "", ...(data.lines ?? [])].join("\n");
  return { event: "custom", title: data.title, text };
}

export function renderNotification(
  event: NotificationEvent,
): RenderedNotification {
  switch (event.type) {
    case "contact_request":
      return renderContactRequest(event.data);
    case "booking_request":
      return renderBookingRequest(event.data);
    case "order_request":
      return renderOrderRequest(event.data);
    case "custom":
      return renderCustom(event.data);
  }
}
