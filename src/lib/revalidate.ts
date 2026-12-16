import type { ContentCacheTag } from "@/lib/content-cache"
import { CONTENT_ROUTES, localizedRoutePaths } from "@/lib/routing/site-routes"

interface RevalidateSiteOptions {
  extraPaths?: string[]
  tags?: ContentCacheTag[]
}

/**
 * Инвалидирует ISR-кеш страниц и кэш данных Payload после правок в админке.
 *
 * Вызывается из Payload-хуков afterChange/afterDelete. `next/cache`
 * подгружается динамически, чтобы конфиг Payload оставался рабочим в CLI
 * (generate:types и т.п.) вне Next.js-контекста. Вне Next-контекста вызов
 * молча игнорируется, чтобы не ронять запись.
 */
export const revalidateSite = async ({
  extraPaths = [],
  tags = [],
}: RevalidateSiteOptions = {}): Promise<void> => {
  const paths = new Set<string>()
  for (const path of CONTENT_ROUTES.map((route) => route.path)) {
    for (const localized of localizedRoutePaths(path)) paths.add(localized)
  }
  for (const path of extraPaths) {
    for (const localized of localizedRoutePaths(path)) paths.add(localized)
  }
  paths.add("/sitemap.xml")

  try {
    const { revalidatePath, revalidateTag } = await import("next/cache")
    for (const path of paths) revalidatePath(path)
    for (const tag of new Set(tags)) revalidateTag(tag, { expire: 0 })
  } catch {
    // revalidatePath/revalidateTag доступны только внутри Next.js request/build контекста
  }
}
