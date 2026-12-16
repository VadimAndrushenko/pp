import type { GalleryContent } from "@/types/payload-types"
import type { SeoFields } from "@/lib/seo/metadata"
import { resolveImageUrlNullable } from "./resolveImageUrl"
import { getContent } from "@/i18n/content/get-content"
import { getDictionary } from "@/i18n/get-dictionary"

type SeoFallback = {
  title: string
  description: string
  keywords: string
}

export interface GalleryCardData {
  title: string
  image: string
}

export interface GalleryPageData {
  heading: string
  reportsTitle: string
  reportsSubtitle: string
  photoCard: GalleryCardData
  videoCard: GalleryCardData
  seo: SeoFields
}

export interface GalleryContentData {
  gallery: GalleryPageData
}

const seoOf = (
  value: GalleryContent["gallerySeo"] | undefined,
  defaults: SeoFallback,
): SeoFields => ({
  seoTitle: value?.title || defaults.title,
  seoDescription: value?.description || defaults.description,
  seoKeywords: value?.keywords || defaults.keywords,
  seoImageUrl: resolveImageUrlNullable(value?.image, "hero"),
  seoImageAlt:
    (typeof value?.image === "object" && value?.image ? value.image.alt : null) || "",
})

export const transformGalleryContent = (
  content: GalleryContent | null,
  locale?: string,
): GalleryContentData => {
  const local = getContent(locale)
  const gallery = local.gallery
  const dict = getDictionary(locale)

  const seoDefaults: SeoFallback = {
    title: `${gallery.title} ${gallery.accent} — ${dict.seo.siteName}`,
    description: gallery.description,
    keywords: `${gallery.breadcrumb}, ${dict.seo.restaurantSuffix}`,
  }

  return {
    gallery: {
      heading: content?.heading || gallery.title,
      reportsTitle: content?.reports?.title || gallery.photoAlbumsTitle,
      reportsSubtitle: content?.reports?.subtitle || gallery.photoAlbumsDescription,
      photoCard: {
        title: content?.photoCard?.title || gallery.photoAlbumsTitle,
        image: resolveImageUrlNullable(content?.photoCard?.image, "hero") ?? "",
      },
      videoCard: {
        title: content?.videoCard?.title || gallery.videoAlbumsTitle,
        image: resolveImageUrlNullable(content?.videoCard?.image, "hero") ?? "",
      },
      seo: seoOf(content?.gallerySeo, seoDefaults),
    },
  }
}
