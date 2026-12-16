import type { Metadata } from "next"

import { getSiteSettings } from "@/lib/data/settings"
import { PageHero } from "@/components/ui/page-hero"
import { FindUsSteps } from "@/components/sections/find-us/find-us-steps"
import { LocationCard } from "@/components/sections/find-us/location-card"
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
  const content = getContent(locale).findUs
  return buildPageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: "/find-us",
    locale,
  })
}

export default async function FindUsPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale).findUs
  const { links } = await getSiteSettings(locale)
  const { address, googleMaps, yandexMaps, googleMapsEmbed } = links

  return (
    <>
      <PageHero
      locale={locale}
        titleFont="body"
        align="center"
        breadcrumb={[{ label: content.breadcrumb }]}
        eyebrow={content.eyebrow}
        title={content.title}
        accent={content.accent}
        description={
          <>
            {content.descriptionBefore}{" "}
            <span className="font-semibold text-white">HOLIDAY CENTER</span>{" "}
            {content.descriptionMiddle}{" "}
            <span className="font-semibold text-accent">{content.descriptionFloor}</span>
            {content.descriptionAfter}
          </>
        }
      />

      <FindUsSteps locale={locale} />

      <LocationCard
        address={address}
        googleMaps={googleMaps}
        yandexMaps={yandexMaps}
        googleMapsEmbed={googleMapsEmbed}
        locale={locale}
      />
    </>
  )
}
