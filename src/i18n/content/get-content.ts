import { getLocale, type Locale } from "../config"
import { ru, type ContentDictionary } from "./ru"
import { en } from "./en"

const content = { ru, en } satisfies Record<Locale, ContentDictionary>

export function getContent(locale?: string | null): ContentDictionary {
  return content[getLocale(locale)]
}

export type { ContentDictionary }
