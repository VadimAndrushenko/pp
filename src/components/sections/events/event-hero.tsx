import { CalendarDays, Clock, Ticket } from "lucide-react"
import type { EventItem } from "@/types"
import { PageHero } from "@/components/ui/page-hero"
import { getDictionary } from "@/i18n/get-dictionary"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"

interface EventHeroProps {
  event: Pick<EventItem, "dayOfWeek" | "time" | "title" | "image" | "imageLarge" | "admission">
  titleLine1: string
  titleLine2?: string
  titleLine3?: string
  subtitle: string
  locale?: string
}

export function EventHero({
  event,
  titleLine1,
  titleLine2,
  titleLine3,
  subtitle,
  locale,
}: EventHeroProps) {
  const l = getLocale(locale)
  const dict = getDictionary(l)
  const eventDetail = getContent(l).eventDetail
  const day = dict.weekdays[event.dayOfWeek] ?? event.dayOfWeek
  return (
    <PageHero
      locale={locale}
      breadcrumb={[{ label: dict.eventsUi.allEvents, href: withLocale("/events", l) }, { label: event.title }]}
      eyebrow={`${day} · ${event.time}`}
      title={
        <>
          {titleLine1}
          {titleLine2 ? (
            <>
              <br />
              {titleLine2}
            </>
          ) : null}
          {titleLine3 ? (
            <>
              <br />
              {titleLine3}
            </>
          ) : null}
        </>
      }
      description={
        <span className="font-display text-lg font-semibold uppercase tracking-wider text-accent md:text-xl">
          {subtitle}
        </span>
      }
      facts={[
        { icon: <CalendarDays className="h-4 w-4" strokeWidth={1.75} />, label: eventDetail.when, value: day },
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: eventDetail.start, value: event.time },
        {
          icon: <Ticket className="h-4 w-4" strokeWidth={1.75} />,
          label: eventDetail.entry,
          value: event.admission === "free" ? eventDetail.free : eventDetail.paid,
        },
      ]}
      media={{
        src: event.imageLarge || event.image || "/images/events/monday-afterparty.webp",
        alt: event.title,
        priority: true,
      }}
    />
  )
}
