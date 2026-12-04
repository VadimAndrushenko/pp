const splitList = (value: string | undefined): string[] =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const toPositiveInt = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export type TelegramConfig = {
  token?: string;
  chatIds: string[];
};

export function getTelegramConfig(): TelegramConfig {
  return {
    token:
      process.env.TELEGRAM_BOT_TOKEN?.trim() ||
      process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN?.trim(),
    chatIds: splitList(
      process.env.TELEGRAM_CHAT_IDS?.trim() ||
        process.env.TELEGRAM_CHAT_ID ||
        process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID,
    ),
  };
}

export const rateLimitConfig = {
  limit: toPositiveInt(process.env.NOTIFY_RATE_LIMIT, 5),
  windowMs: toPositiveInt(process.env.NOTIFY_RATE_WINDOW_MS, 10 * 60_000),
};

export function getNotifySecret(): string | undefined {
  const secret = process.env.NOTIFY_API_SECRET?.trim();
  return secret || undefined;
}
