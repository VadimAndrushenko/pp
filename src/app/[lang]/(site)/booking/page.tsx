import type { Metadata } from "next"
import { Clock, Sparkles, Users } from "lucide-react"

import { BookingForm } from "@/components/forms/booking/booking-form"
import { BookingContactAside } from "@/components/sections/booking/booking-contact-aside"
import { BookingSteps } from "@/components/sections/booking/booking-steps"
import { PageHero } from "@/components/ui/page-hero"
import { Section } from "@/components/ui/section"
import { getSiteSettings } from "@/lib/data/settings"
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
  const content = getContent(locale).booking
  return buildPageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: "/booking",
    locale,
  })
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = getLocale(lang)
  const c = getContent(locale).booking
  const { links } = await getSiteSettings(locale)
  const { addressFull, googleMaps, phone, phoneHref } = links

  return (
    <>
      <PageHero
      locale={locale}
        titleFont="body"
        breadcrumb={[{ label: c.breadcrumb }]}
        eyebrow={c.eyebrow}
        title={c.title}
        accent={c.accent}
        description={c.description}
        facts={[
          { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.hours, value: c.facts.hoursValue },
          { icon: <Users className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.guests, value: c.facts.guestsValue },
          { icon: <Sparkles className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.zones, value: c.facts.zonesValue },
        ]}
      />

      <Section className="pt-0">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          <div className="lg:col-span-2">
            <BookingForm />
          </div>

          <BookingContactAside
            whatsapp={links.whatsapp}
            telegram={links.telegram}
            phone={phone}
            phoneHref={phoneHref}
            addressFull={addressFull}
            googleMaps={googleMaps}
            locale={locale}
          />
        </div>
      </Section>

      <BookingSteps locale={locale} />
    </>
  )
}
