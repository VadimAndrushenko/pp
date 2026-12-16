export const LOCALES = ["ru", "en"] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = "ru"

/** Названия языков. */
export const LOCALE_LABELS: Record<Locale, string> = {
  ru: "Русский",
  en: "English",
}

export const INTL_LOCALE: Record<Locale, string> = {
  ru: "ru-RU",
  en: "en-US",
}

export const OG_LOCALE: Record<Locale, string> = {
  ru: "ru_RU",
  en: "en_US",
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value)
}

export function getLocale(value?: string | null): Locale {
  return value && isLocale(value) ? value : DEFAULT_LOCALE
}
