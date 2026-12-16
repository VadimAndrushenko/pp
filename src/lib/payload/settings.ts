import type { Setting } from "@/types/payload-types"
import { cache } from "react"
import { unstable_cache } from "next/cache"

import { CONTENT_CACHE_TAGS, CONTENT_REVALIDATE_SECONDS } from "@/lib/content-cache"
import { type Locale, getLocale } from "@/i18n/config"
import { getPayloadClient } from "./payload"

const loadSettings = unstable_cache(
  async (locale: Locale): Promise<Setting | null> => {
    const payload = await getPayloadClient()

    const data = await payload.findGlobal({
      slug: "settings",
      depth: 2,
      locale,
    })

    return data as Setting
  },
  ["settings"],
  {
    revalidate: CONTENT_REVALIDATE_SECONDS,
    tags: [CONTENT_CACHE_TAGS.settings],
  },
)

export const getSettings = cache((locale?: string): Promise<Setting | null> => {
  return loadSettings(getLocale(locale))
})
