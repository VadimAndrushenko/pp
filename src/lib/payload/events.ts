import type { Event } from "@/types/payload-types"
import { cache } from "react"
import { unstable_cache } from "next/cache"

import { CONTENT_CACHE_TAGS, CONTENT_REVALIDATE_SECONDS } from "@/lib/content-cache"
import { DEFAULT_LOCALE, type Locale, getLocale } from "@/i18n/config"
import { getPayloadClient } from "./payload"

const loadEvents = unstable_cache(
  async (locale: Locale): Promise<Event[]> => {
    const payload = await getPayloadClient()

    const { docs } = await payload.find({
      collection: "events",
      sort: "order",
      pagination: false,
      draft: false,
      depth: 1,
      locale,
    })

    return docs as Event[]
  },
  ["events"],
  {
    revalidate: CONTENT_REVALIDATE_SECONDS,
    tags: [CONTENT_CACHE_TAGS.events],
  },
)

export const getEvents = cache((locale?: string): Promise<Event[]> => {
  return loadEvents(getLocale(locale))
})

export const getEventBySlug = cache(async (slug: string, locale?: string): Promise<Event | null> => {
  const events = await getEvents(locale)
  return events.find((event) => event.slug === slug) ?? null
})

export async function getEventSlugs(): Promise<string[]> {
  const events = await getEvents(DEFAULT_LOCALE)
  return events.map((event) => event.slug).filter(Boolean)
}
