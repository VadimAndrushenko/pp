import type { MetadataRoute } from 'next'
import { getEvents } from '@/lib/payload/events'
import { getMenuCategories } from '@/lib/payload/menu'
import { siteUrl } from '@/lib/seo/config'
import { LOCALES } from '@/i18n/config'
import { localeAlternates, withLocale } from '@/lib/locale'
import { CONTENT_ROUTES } from '@/lib/routing/site-routes'

export const revalidate = 5400

type ChangeFrequency = MetadataRoute.Sitemap[number]['changeFrequency']

/** Строит записи sitemap сразу для всех языков + hreflang-альтернативы. */
function localizedEntries(
  path: string,
  lastModified: Date,
  changeFrequency: ChangeFrequency,
  priority: number,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(localeAlternates(path)).map(([code, href]) => [code, `${siteUrl}${href}`]),
  )

  return LOCALES.map((locale) => ({
    url: `${siteUrl}${withLocale(path, locale)}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages },
  }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const urls: MetadataRoute.Sitemap = CONTENT_ROUTES.flatMap(
    ({ path, changeFrequency, priority }) =>
      localizedEntries(path, now, changeFrequency, priority),
  )

  const events = await getEvents()
  for (const event of events) {
    if (!event.slug) continue

    urls.push(
      ...localizedEntries(
        `/events/${event.slug}`,
        event.updatedAt ? new Date(event.updatedAt) : now,
        'weekly',
        0.7,
      ),
    )
  }

  const categories = await getMenuCategories()
  for (const category of categories) {
    if (!category.slug) continue

    urls.push(
      ...localizedEntries(
        `/menu/${category.slug}`,
        category.updatedAt ? new Date(category.updatedAt) : now,
        'weekly',
        0.8,
      ),
    )
  }

  return urls
}
