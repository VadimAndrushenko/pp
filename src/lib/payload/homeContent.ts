import type { HomeContent } from "@/types/payload-types"
import { cache } from "react"
import { unstable_cache } from "next/cache"

import { CONTENT_CACHE_TAGS, CONTENT_REVALIDATE_SECONDS } from "@/lib/content-cache"
import { type Locale, getLocale } from "@/i18n/config"
import { getPayloadClient } from "./payload"

const loadHomeContent = unstable_cache(
  async (locale: Locale): Promise<HomeContent | null> => {
    const payload = await getPayloadClient()

    const global = (await payload.findGlobal({
      slug: "home-content",
      depth: 2,
      draft: false,
      locale,
    })) as HomeContent

    return global
  },
  ["home-content"],
  {
    revalidate: CONTENT_REVALIDATE_SECONDS,
    tags: [CONTENT_CACHE_TAGS.home],
  },
)

export const getHomeContent = cache((locale?: string): Promise<HomeContent | null> => {
  return loadHomeContent(getLocale(locale))
})
