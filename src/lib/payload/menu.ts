import type { MenuCategory } from "@/types/payload-types"
import { cache } from "react"
import { unstable_cache } from "next/cache"

import { CONTENT_CACHE_TAGS, CONTENT_REVALIDATE_SECONDS } from "@/lib/content-cache"
import { DEFAULT_LOCALE, type Locale, getLocale } from "@/i18n/config"
import { getPayloadClient } from "./payload"

const loadMenuCategories = unstable_cache(
  async (locale: Locale): Promise<MenuCategory[]> => {
    const payload = await getPayloadClient()

    const { docs } = await payload.find({
      collection: "menu-categories",
      sort: "order",
      pagination: false,
      draft: false,
      depth: 1,
      locale,
    })

    return docs as MenuCategory[]
  },
  ["menu-categories"],
  {
    revalidate: CONTENT_REVALIDATE_SECONDS,
    tags: [CONTENT_CACHE_TAGS.menu],
  },
)

export const getMenuCategories = cache((locale?: string): Promise<MenuCategory[]> => {
  return loadMenuCategories(getLocale(locale))
})

export async function getMenuSlugs(): Promise<string[]> {
  const categories = await getMenuCategories(DEFAULT_LOCALE)
  return categories.map((category) => category.slug).filter(Boolean)
}
