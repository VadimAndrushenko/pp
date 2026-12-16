import { cache } from "react"
import { getHomeContent } from "@/lib/payload/homeContent"
import { transformHomeContent, type HomeContentData } from "@/lib/transformData"

export const getHomeContentData = cache(async (locale?: string): Promise<HomeContentData> => {
  const home = await getHomeContent(locale)
  return transformHomeContent(home, locale)
})
