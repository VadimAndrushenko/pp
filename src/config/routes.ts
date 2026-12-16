import { stripLocale } from "@/lib/locale"

/**
 * Единый список публичных маршрутов сайта.
 * Страницы, которых здесь нет, считаются отключёнными: ссылки на них
 * отфильтровываются из сервисов и навигации, чтобы не было битых переходов.
 */
export const PUBLIC_ROUTES = [
  "/",
  "/banquet",
  "/booking",
  "/contacts",
  "/delivery",
  "/events",
  "/find-us",
  "/gallery",
  "/gallery/photos",
  "/gallery/videos",
  "/hookah",
  "/hookah/out",
  "/hotel",
  "/menu",
  "/promotions",
  "/today",
] as const

const publicRouteSet = new Set<string>(PUBLIC_ROUTES)

const normalizePath = (href: string) => {
  const path = stripLocale(href.split("?")[0].split("#")[0])
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1)
  return path
}

export const isPublicRouteEnabled = (href?: string | null): boolean => {
  if (!href) return false
  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return true
  }
  return publicRouteSet.has(normalizePath(href))
}

export const filterEnabledServices = <T extends { href?: string | null }>(services: T[]): T[] =>
  services.filter((service) => isPublicRouteEnabled(service.href))
