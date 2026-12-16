export const CONTENT_REVALIDATE_SECONDS = 5400

/** Теги кэша данных Payload. Сбрасываются из хуков после правок в админке. */
export const CONTENT_CACHE_TAGS = {
  settings: "settings",
  home: "home-content",
  menu: "menu",
  events: "events",
  gallery: "gallery",
} as const

export type ContentCacheTag = (typeof CONTENT_CACHE_TAGS)[keyof typeof CONTENT_CACHE_TAGS]

export const ALL_CONTENT_CACHE_TAGS: ContentCacheTag[] = Object.values(CONTENT_CACHE_TAGS)
