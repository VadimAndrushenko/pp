import type { GalleryContent } from "@/types/payload-types"
import { cache } from "react"
import { unstable_cache } from "next/cache"

import { CONTENT_CACHE_TAGS, CONTENT_REVALIDATE_SECONDS } from "@/lib/content-cache"
import { type Locale, getLocale } from "@/i18n/config"
import { getPayloadClient } from "./payload"

const loadGalleryContent = unstable_cache(
  async (locale: Locale): Promise<GalleryContent | null> => {
    const payload = await getPayloadClient()

    const global = (await payload.findGlobal({
      slug: "gallery-content",
      depth: 2,
      draft: false,
      locale,
    })) as GalleryContent

    return global
  },
  ["gallery-content"],
  {
    revalidate: CONTENT_REVALIDATE_SECONDS,
    tags: [CONTENT_CACHE_TAGS.gallery],
  },
)

export const getGalleryContent = cache((locale?: string): Promise<GalleryContent | null> => {
  return loadGalleryContent(getLocale(locale))
})
