import type { Metadata } from "next"

import { Breadcrumb } from "@/components/layout/breadcrumb"
import { PhotoAlbums } from "@/components/sections/gallery/photo-albums"
import { getGalleryPhotosData } from "@/lib/data/gallery"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"
import { buildPageMetadata } from "@/lib/seo/metadata"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale).gallery
  return buildPageMetadata({
    title: `${content.photoAlbumsTitle} ${content.photoAlbumsAccent}`,
    description: content.photoAlbumsDescription,
    path: "/gallery/photos",
    locale,
  })
}

export default async function GalleryPhotosPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale).gallery
  const photos = await getGalleryPhotosData(locale)

  return (
    <>
      <Breadcrumb
        locale={locale}
        items={[
          { label: content.breadcrumb, href: withLocale("/gallery", locale) },
          { label: content.photosBreadcrumb },
        ]}
      />
      <PhotoAlbums photos={photos} />
    </>
  )
}
