import type { Metadata } from "next"
import { GalleryHeading } from "@/components/sections/gallery/gallery-heading"
import { GalleryReportsHeading } from "@/components/sections/gallery/gallery-reports-heading"
import { HeroCards } from "@/components/sections/gallery/hero-cards"
import { RestaurantVideo } from "@/components/ui/restaurant-video"
import { Section } from "@/components/ui/section"
import { getGalleryContentData } from "@/lib/data/galleryContent"
import { buildMetadata } from "@/lib/seo/metadata"
import { getLocale } from "@/i18n/config"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = await getGalleryContentData(locale)

  return buildMetadata({
    seo: content.gallery.seo,
    title: content.gallery.heading,
    description: content.gallery.reportsSubtitle,
    path: "/gallery",
    locale,
  })
}

export default async function GalleryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = await getGalleryContentData(locale)

  return (
    <>
      <GalleryHeading title={content.gallery.heading} locale={locale} />
      <RestaurantVideo />
      <Section className="pt-0">
        <GalleryReportsHeading
          title={content.gallery.reportsTitle}
          subtitle={content.gallery.reportsSubtitle}
          locale={locale}
        />
        <HeroCards
          photoCard={content.gallery.photoCard}
          videoCard={content.gallery.videoCard}
          locale={locale}
        />
      </Section>
    </>
  )
}
