import type { GalleryReport, GalleryVideo } from "@/types/payload-types"
import { cache } from "react"
import { unstable_cache } from "next/cache"

import { CONTENT_CACHE_TAGS, CONTENT_REVALIDATE_SECONDS } from "@/lib/content-cache"
import { type Locale, getLocale } from "@/i18n/config"
import { getPayloadClient } from "./payload"

const loadGalleryVideos = unstable_cache(
  async (locale: Locale): Promise<GalleryVideo[]> => {
    const payload = await getPayloadClient()

    const { docs } = await payload.find({
      collection: "gallery-videos",
      sort: "order",
      pagination: false,
      draft: false,
      locale,
    })

    return docs as GalleryVideo[]
  },
  ["gallery-videos"],
  {
    revalidate: CONTENT_REVALIDATE_SECONDS,
    tags: [CONTENT_CACHE_TAGS.gallery],
  },
)

const loadGalleryReports = unstable_cache(
  async (locale: Locale): Promise<GalleryReport[]> => {
    const payload = await getPayloadClient()

    const { docs } = await payload.find({
      collection: "gallery-reports",
      sort: "order",
      pagination: false,
      draft: false,
      depth: 1,
      locale,
    })

    return docs as GalleryReport[]
  },
  ["gallery-reports"],
  {
    revalidate: CONTENT_REVALIDATE_SECONDS,
    tags: [CONTENT_CACHE_TAGS.gallery],
  },
)

export const getGalleryVideos = cache((locale?: string): Promise<GalleryVideo[]> => {
  return loadGalleryVideos(getLocale(locale))
})

export const getGalleryReports = cache((locale?: string): Promise<GalleryReport[]> => {
  return loadGalleryReports(getLocale(locale))
})

export const getGalleryPhotos = cache((locale?: string): Promise<GalleryReport[]> => {
  return getGalleryReports(locale)
})
