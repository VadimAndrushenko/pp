import type { Metadata } from "next"

import { Breadcrumb } from "@/components/layout/breadcrumb"
import { VideoAlbums } from "@/components/sections/gallery/videos-grid"
import { getGalleryVideosData } from "@/lib/data/gallery"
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
    title: `${content.videoAlbumsTitle} ${content.videoAlbumsAccent}`,
    description: content.videoAlbumsDescription,
    path: "/gallery/videos",
    locale,
  })
}

export default async function GalleryVideosPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale).gallery
  const videos = await getGalleryVideosData(locale)

  return (
    <>
      <Breadcrumb
        locale={locale}
        items={[
          { label: content.breadcrumb, href: withLocale("/gallery", locale) },
          { label: content.videosBreadcrumb },
        ]}
      />
      <VideoAlbums videos={videos} />
    </>
  )
}
