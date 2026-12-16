import type { HomeContent } from "@/types/payload-types"
import type { ServiceItem } from "@/types"
import type { GalleryPick } from "@/globals/components/galleryPicksShared"
import type { SeoFields } from "@/lib/seo/metadata"
import { filterEnabledServices } from "@/config/routes"
import { resolveImageUrlNullable } from "./resolveImageUrl"
import { getContent } from "@/i18n/content/get-content"
import { withLocale } from "@/lib/locale"

export interface QuickNavItemData {
  icon: string
  label: string
  desc: string
  href: string
}

export interface HomeSectionTitles {
  menu: string
  events: string
  gallery: string
}

export interface HeroSectionData {
  title: {
    text: string
    accent: string
  }
  cuisines: string
  neonSlogan: {
    line1: string
    accent1: string
    accent2: string
    subtitle: string
  }
}

export interface HomeContentData {
  services: ServiceItem[]
  seo: SeoFields
  sectionTitles: HomeSectionTitles
  hero: HeroSectionData
  quickNav: QuickNavItemData[]
  galleryPhotoPicks: GalleryPick[]
  galleryVideoPicks: GalleryPick[]
}

const picksOf = (value: unknown): GalleryPick[] => {
  if (Array.isArray(value)) {
    const valid = value.filter(
      (item): item is GalleryPick =>
        item && typeof item === "object" && typeof item.reportId === "string" && typeof item.key === "string",
    )
    return valid
  }
  return []
}

export const transformHomeContent = (
  home: HomeContent | null,
  locale?: string,
): HomeContentData => {
  const content = getContent(locale)
  const services = filterEnabledServices(
    home && home.services && home.services.length > 0
      ? home.services.map((service) => ({
          id: String(service.id),
          icon: service.icon || "",
          title: service.title,
          description: service.description,
          href: service.href?.startsWith("/") ? service.href : "/booking",
        }))
      : [],
  ).map((service) => ({
    ...service,
    href: withLocale(service.href, locale),
  }))

  const quickNav = filterEnabledServices(
    (home?.quickNav ?? []).map((item) => ({
      icon: item.icon || "circle",
      label: item.label,
      desc: item.desc || "",
      href: item.href === "/events" ? "/today" : item.href,
    })),
  ).map((item) => ({
    ...item,
    href: withLocale(item.href, locale),
  }))

  return ({
  services,
  seo: {
    seoTitle: home?.seoTitle || "",
    seoDescription: home?.seoDescription || "",
    seoKeywords: home?.seoKeywords || "",
    seoImageUrl: resolveImageUrlNullable(home?.seoImage, "hero"),
    seoImageAlt:
      (typeof home?.seoImage === "object" && home?.seoImage ? home.seoImage.alt : null) ||
      "",
    seoFaviconUrl: resolveImageUrlNullable(home?.seoFavicon),
  },
  sectionTitles: {
    menu: home?.menuTitle || content.main.menuTitle.toUpperCase(),
    events: home?.eventsTitle || content.main.eventsTitle.toUpperCase(),
    gallery: home?.galleryTitle || content.main.galleryTitle.toUpperCase(),
  },
  hero: {
    title: {
      text: home?.title?.text || content.site.tagline.replace("!", ""),
      accent: home?.title?.accent || "",
    },
    cuisines: home?.cuisines || content.site.cuisines,
    neonSlogan: {
      line1: home?.neonSlogan?.line1 || content.site.neonSlogan.line1,
      accent1: home?.neonSlogan?.accent1 || content.site.neonSlogan.accent1,
      accent2: home?.neonSlogan?.accent2 || content.site.neonSlogan.accent2,
      subtitle: home?.neonSlogan?.subtitle || content.site.neonSlogan.subtitle,
    },
  },
  quickNav,
  galleryPhotoPicks: picksOf(home?.galleryPhotoPicks),
  galleryVideoPicks: picksOf(home?.galleryVideoPicks),
  })
}
