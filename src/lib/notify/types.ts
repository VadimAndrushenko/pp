export type NotifyChannelId = "telegram";

export type ContactRequestData = {
  title: string;
  name: string;
  contact: string;
  date?: string;
  time?: string;
  message?: string;
  locale?: string;
};

export type BookingRequestData = {
  name: string;
  contact: string;
  date: string;
  time: string;
  guests: string;
  zone: string;
  occasion: string;
  comment?: string;
  locale?: string;
};

export type OrderItemData = {
  name: string;
  quantity: number;
  price: number;
  original: number;
  discount?: number;
  outOfStock?: boolean;
};

export type OrderRequestData = {
  name: string;
  address: string;
  contactMethod: string;
  contact: string;
  comment?: string;
  items: OrderItemData[];
  deliveryFee: number;
  total: number;
  locale?: string;
};

export type CustomNotificationData = {
  title: string;
  lines?: string[];
};

export type NotificationEvent =
  | { type: "contact_request"; data: ContactRequestData }
  | { type: "booking_request"; data: BookingRequestData }
  | { type: "order_request"; data: OrderRequestData }
  | { type: "custom"; data: CustomNotificationData };

/** Событие в том виде, в котором его принимает /api/notify. */
export type NotificationRequestEvent = NotificationEvent;

export type RenderedNotification = {
  event: NotificationEvent["type"];
  title: string;
  text: string;
};

export type ChannelResult = {
  channel: NotifyChannelId;
  ok: boolean;
  error?: string;
};

export type NotifyResult = {
  ok: boolean;
  results: ChannelResult[];
};

export type NotificationChannel = {
  id: NotifyChannelId;
  isEnabled: () => boolean;
  send: (message: RenderedNotification) => Promise<ChannelResult>;
};
