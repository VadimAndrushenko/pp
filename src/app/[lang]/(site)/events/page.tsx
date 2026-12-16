import type { Metadata } from "next"
import { PartyPopper } from "lucide-react"

import { EventsList } from "@/components/sections/events/events-list"
import { CtaPanel } from "@/components/ui/cta-panel"
import { PageHero } from "@/components/ui/page-hero"
import { getEvents } from "@/lib/payload/events"
import { transformEvents, sortEventsByStart } from "@/lib/transformData"
import { getSiteSettings } from "@/lib/data/settings"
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
  const content = getContent(locale)
  return buildPageMetadata({
    title: content.events.metaTitle,
    description: content.events.metaDescription,
    path: "/events",
    locale,
  })
}

export default async function EventsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale)
  const events = sortEventsByStart(
    await getEvents(locale).then((docs) => transformEvents(docs, new Date(), locale)),
  )
  const { links } = await getSiteSettings(locale)

  return (
    <>
      <PageHero
      locale={locale}
        titleFont="body"
        breadcrumb={[{ label: content.events.breadcrumb }]}
        eyebrow={content.events.eyebrow}
        title={content.events.title}
        accent={content.events.accent}
        description={content.events.description}
      />

      <EventsList events={events} />

      <CtaPanel
        icon={<PartyPopper className="h-6 w-6" strokeWidth={1.75} />}
        eyebrow={content.events.ctaEyebrow}
        title={content.events.ctaTitle}
        description={content.events.ctaDescription}
        primary={{ href: withLocale(links.bookingForm, locale), label: content.events.ctaPrimary }}
        secondary={{ href: withLocale("/contacts", locale), label: content.events.ctaSecondary }}
      />
    </>
  )
}
