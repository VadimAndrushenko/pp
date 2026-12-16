import { DEFAULT_LOCALE, LOCALES, getLocale, isLocale } from "@/i18n/config"

/** Добавляет к пути префикс языка (кроме языка по умолчанию). */
export function withLocale(path: string, locale?: string | null): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path
  }

  if (!path) return path

  const [beforeHash, hash] = path.split("#")
  const [pathname, query] = beforeHash.split("?")
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`
  const currentLocale = getLocale(locale)

  const localized =
    currentLocale === DEFAULT_LOCALE
      ? normalized
      : normalized === "/"
        ? `/${currentLocale}`
        : `/${currentLocale}${normalized}`

  return `${localized}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`
}

/** Заменяет префикс языка в текущем пути. */
export function switchLocalePath(pathname: string, locale?: string | null): string {
  const segments = pathname.split("/").filter(Boolean)
  if (segments[0] && isLocale(segments[0])) segments.shift()

  const targetLocale = getLocale(locale)
  const rest = segments.join("/")

  if (targetLocale === DEFAULT_LOCALE) return rest ? `/${rest}` : "/"
  return rest ? `/${targetLocale}/${rest}` : `/${targetLocale}`
}

/** hreflang-альтернативы для пути. */
export function localeAlternates(path = "/"): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((locale) => [locale, withLocale(path, locale)])),
    "x-default": withLocale(path, DEFAULT_LOCALE),
  }
}

/** Убирает префикс языка из пути. */
export function stripLocale(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean)
  if (segments[0] && isLocale(segments[0])) segments.shift()
  return segments.length ? `/${segments.join("/")}` : "/"
}
