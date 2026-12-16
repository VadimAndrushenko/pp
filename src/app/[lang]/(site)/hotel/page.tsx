import type { Metadata } from "next"
import { HotelHero } from "@/components/sections/hotel/hotel-hero"
import { HotelAmenities } from "@/components/sections/hotel/hotel-amenities"
import { HotelCta } from "@/components/sections/hotel/hotel-cta"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"
import { buildPageMetadata } from "@/lib/seo/metadata"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale).hotel
  return buildPageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: "/hotel",
    locale,
  })
}

export default async function HotelPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = getLocale(lang)
  return (
    <>
      <HotelHero locale={locale} />
      <HotelAmenities locale={locale} />
      <HotelCta locale={locale} />
    </>
  )
}
