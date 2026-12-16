import { getLocale, type Locale } from "./config"
import { ru, type Dictionary } from "./dictionaries/ru"
import { en } from "./dictionaries/en"

const dictionaries = { ru, en } satisfies Record<Locale, Dictionary>

export function getDictionary(locale?: string | null): Dictionary {
  return dictionaries[getLocale(locale)]
}

export type { Dictionary }
