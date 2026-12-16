import type { Locale } from "@/i18n/config"
import type { GalleryPhoto, GalleryVideo } from "@/types"
import { getGalleryPhotos, getGalleryVideos } from "@/lib/payload/gallery"
import { transformGalleryPhotos } from "@/lib/transformData/galleryPhotosTransform"
import { transformGalleryVideos } from "@/lib/transformData/galleryTransform"

/** Фотоотчёты из Payload, подготовленные для страницы галереи. */
export async function getGalleryPhotosData(locale: Locale): Promise<GalleryPhoto[]> {
  return transformGalleryPhotos(await getGalleryPhotos(locale), locale)
}

/** Видеоотчёты из Payload, подготовленные для страницы галереи. */
export async function getGalleryVideosData(locale: Locale): Promise<GalleryVideo[]> {
  return transformGalleryVideos(await getGalleryVideos(locale), locale)
}
