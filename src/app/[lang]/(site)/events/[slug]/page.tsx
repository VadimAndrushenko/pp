import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { PartyPopper } from "lucide-react"

import { CtaPanel } from "@/components/ui/cta-panel"
import { EventHero } from "@/components/sections/events/event-hero"
import { EventDescription } from "@/components/sections/events/event-description"
import { EventProgram } from "@/components/sections/events/event-program"
import { EventBanner } from "@/components/sections/events/event-banner"
import { EventInfo } from "@/components/sections/events/event-info"
import { EventDaySchedule } from "@/components/sections/events/event-day-schedule"
import type { EventDetail } from "@/lib/transformData"
import type { EventItem } from "@/types"
import { getEvents, getEventBySlug, getEventSlugs } from "@/lib/payload/events"
import {
  transformEvent,
  transformEvents,
  transformEventDetail,
  sortEventsByStart,
} from "@/lib/transformData"
import { resolveImageUrlNullable } from "@/lib/transformData/resolveImageUrl"
import { buildMetadata } from "@/lib/seo/metadata"
import { EventStructuredData } from "@/components/seo/StructuredData"
import { getSiteSettings } from "@/lib/data/settings"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"

async function getEventWithDetails(
  slug: string,
  locale: string,
): Promise<{ event: EventItem; details: EventDetail; dbEvent: Awaited<ReturnType<typeof getEventBySlug>> } | null> {
  const dbEvent = await getEventBySlug(slug, locale)
  if (!dbEvent) return null

  const details = transformEventDetail(dbEvent, locale)
  if (!details) return null

  return { event: transformEvent(dbEvent, locale), details, dbEvent }
}

export async function generateStaticParams() {
  const slugs = await getEventSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}): Promise<Metadata> {
  const { lang, slug } = await params
  const locale = getLocale(lang)
  const event = await getEventBySlug(slug, locale)
  if (!event) return {}

  return buildMetadata({
    seo: event,
    title: event.title,
    description: event.description,
    path: `/events/${event.slug}`,
    image: resolveImageUrlNullable(event.image),
    locale,
  })
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await params
  const locale = getLocale(lang)
  const content = getContent(locale)
  const data = await getEventWithDetails(slug, locale)

  if (!data) {
    notFound()
  }

  const { event, details, dbEvent } = data
  const { links } = await getSiteSettings(locale)

  const allEventsData = await getEvents(locale).then((docs) =>
    transformEvents(docs, new Date(), locale),
  )
  const allEvents = sortEventsByStart(allEventsData)

  const hexRaw = event.accentColor?.trim().replace(/^#/, "")
  const schemaEvent = dbEvent ?? {
    title: event.title,
    slug: event.slug,
    description: event.description,
    date: "",
    time: event.time,
    scheduleType: "recurring" as const,
    specificDate: null,
    image: 0,
    admission: "free" as const,
  }

  const accentCss =
    hexRaw && /^([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hexRaw)
      ? [
          `--color-accent:#${hexRaw}`,
          "--color-accent-hover:color-mix(in srgb, var(--color-accent) 80%, #000)",
          "--color-accent-dim:color-mix(in srgb, var(--color-accent) 60%, transparent)",
          "--color-border:color-mix(in srgb, var(--color-accent) 60%, transparent)",
        ].join(";")
      : null

  return (
    <div>
      {accentCss && (
        <style dangerouslySetInnerHTML={{ __html: `:root:root{${accentCss}}` }} />
      )}
      <EventStructuredData event={schemaEvent} links={links} locale={locale} />
      <EventHero
        event={event}
        titleLine1={details.titleLine1}
        titleLine2={details.titleLine2}
        titleLine3={details.titleLine3}
        subtitle={details.subtitle}
        locale={locale}
      />
      <EventDescription description={event.description} locale={locale} />
      <EventProgram heading={details.featuresHeading} features={details.features} />
      <EventBanner locale={locale} />
      <EventInfo time={event.time} dayOfWeek={event.dayOfWeek} locale={locale} />
      <CtaPanel
        icon={<PartyPopper className="h-6 w-6" strokeWidth={1.75} />}
        eyebrow={content.eventDetail.ctaEyebrow}
        title={content.eventDetail.ctaTitle}
        description={content.eventDetail.ctaDescription}
        primary={{ href: withLocale(links.bookingForm, locale), label: content.eventDetail.ctaPrimary }}
        secondary={{
          href: withLocale("/events", locale),
          label: content.eventDetail.ctaSecondary,
        }}
      />
      <EventDaySchedule events={allEvents} currentSlug={event.slug} locale={locale} />
    </div>
  )
}
