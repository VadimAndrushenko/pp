import type { MetadataRoute } from "next"

import { LOCALES } from "@/i18n/config"

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>

export interface ContentRoute {
  path: string
  changeFrequency: ChangeFrequency
  priority: number
}

/**
 * Реестр статических контентных страниц.
 * Используется для sitemap и ревалидации после правок в админке.
 * Сами страницы лежат в src/app/[lang]/(site).
 */
export const CONTENT_ROUTES = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/menu", changeFrequency: "daily", priority: 0.9 },
  { path: "/events", changeFrequency: "daily", priority: 0.9 },
  { path: "/contacts", changeFrequency: "monthly", priority: 0.8 },
  { path: "/booking", changeFrequency: "monthly", priority: 0.8 },
  { path: "/find-us", changeFrequency: "monthly", priority: 0.7 },
  { path: "/banquet", changeFrequency: "monthly", priority: 0.7 },
  { path: "/delivery", changeFrequency: "weekly", priority: 0.7 },
  { path: "/hookah", changeFrequency: "weekly", priority: 0.7 },
  { path: "/hookah/out", changeFrequency: "weekly", priority: 0.7 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.6 },
  { path: "/gallery/photos", changeFrequency: "weekly", priority: 0.6 },
  { path: "/gallery/videos", changeFrequency: "weekly", priority: 0.6 },
  { path: "/hotel", changeFrequency: "monthly", priority: 0.6 },
  { path: "/promotions", changeFrequency: "weekly", priority: 0.6 },
] as const satisfies readonly ContentRoute[]

/** Параметры [lang] для статической генерации всех страниц сайта. */
export const localeStaticParams = () => LOCALES.map((lang) => ({ lang }))

/**
 * Внутренние пути маршрута /[lang]/... — именно они попадают в ISR-кэш,
 * потому что proxy переписывает URL без префикса на /ru/...
 */
export const localizedRoutePaths = (path: string): string[] => {
  const normalized = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`
  return LOCALES.map((locale) => `/${locale}${normalized}`)
}
