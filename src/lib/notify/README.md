# notify

Единая точка отправки сообщений. Все тексты — в `templates.ts`, все настройки — в `config.ts`, все каналы — в `channels/`.

## Из серверного кода

```ts
import { notify } from "@/lib/notify";

const result = await notify({
  type: "contact_request",
  data: {
    title: "Напишите нам",
    name: "Иван",
    contact: "@username",
    message: "Привет",
  },
});

if (!result.ok) {
  // сообщение не доставлено ни в один канал
}
```

Для произвольного сообщения (только серверный код):

```ts
await notify({
  type: "custom",
  data: { title: "Скрипт завершён", lines: ["Всего: 42"] },
});
```

## Из клиентского компонента

```ts
import { sendNotification } from "@/lib/notify/client";

const result = await sendNotification({
  type: "booking_request",
  data: {
    name: "Иван",
    contact: "@username",
    date: "2026-11-28",
    time: "20:00",
    guests: "4",
    zone: "Терраса",
    occasion: "День рождения",
  },
});

if (!result.ok) {
  // показать ошибку
}
```

## События

- `contact_request` — форма обратной связи;
- `booking_request` — бронирование стола;
- `order_request` — заказ из корзины;
- `custom` — произвольное сообщение, только с `x-notify-secret`.

## Через API

```bash
curl -X POST http://localhost:3000/api/notify \
  -H 'Content-Type: application/json' \
  -d '{
    "type": "contact_request",
    "data": {
      "title": "Напишите нам",
      "name": "Иван",
      "contact": "@username",
      "message": "Привет"
    }
  }'
```

Ответы: `200 { "ok": true }`, `400` — валидация, `429` — лимит, `502` — Telegram, `500` — сервер.

Событие `custom` через API доступно только с заголовком `x-notify-secret: <NOTIFY_API_SECRET>`.

## Куда уходит

`TELEGRAM_CHAT_IDS` — получатели через запятую (админ, группа, менеджер). Добавили chat_id в env — сообщение ушло ещё и туда, код менять не нужно.

Старые `NEXT_PUBLIC_TELEGRAM_BOT_TOKEN` и `NEXT_PUBLIC_TELEGRAM_CHAT_ID` поддерживаются для совместимости, но лучше использовать серверные `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_IDS`.

## Как добавить канал

1. Создать `channels/<name>.ts`, реализовать `NotificationChannel` из `types.ts`.
2. Добавить канал в массив `channels` в `index.ts`.
3. Добавить его env в `config.ts`.

Формы и API при этом не меняются — они работают только с `notify()` / `sendNotification()`.
