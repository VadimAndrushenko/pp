import type { Metadata } from "next"
import { BanquetHero } from "@/components/sections/banquet/hero"
import { BanquetFeatures, BanquetOccasions } from "@/components/sections/banquet/features"
import { BanquetCta } from "@/components/sections/banquet/cta"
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
  const content = getContent(locale).banquet
  return buildPageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: "/banquet",
    locale,
  })
}

export default async function BanquetPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = getLocale(lang)
  return (
    <>
      <BanquetHero locale={locale} />
      <BanquetFeatures locale={locale} />
      <BanquetOccasions locale={locale} />
      <BanquetCta locale={locale} />
    </>
  )
}
