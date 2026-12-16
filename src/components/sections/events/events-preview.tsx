"use client"

import Link from "next/link"
import { useMemo } from "react"
import { EventCard } from "@/components/ui/event-card"
import { EventDayCard } from "@/components/ui/event-day-card"
import Slider from "@/components/ui/Slider"
import { ArrowRight } from "lucide-react"
import type { EventItem } from "@/types"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { useContent } from "@/components/providers/locale-provider"

interface EventsPreviewProps {
  title?: string
  events: EventItem[]
  linkHref?: string
  linkLabel?: string
  cardVariant?: "carousel" | "cell"
}

export function EventsPreview({
  title,
  events,
  linkHref,
  linkLabel,
  cardVariant = "carousel",
}: EventsPreviewProps) {
  const content = useContent()
  const heading = title ?? content.events.title
  const groupedByDay = useMemo(() => {
    const days: Array<{ events: EventItem[] }> = []
    for (const event of events) {
      const day = days.find((d) => d.events[0].dayOfWeek === event.dayOfWeek)
      if (day) day.events.push(event)
      else days.push({ events: [event] })
    }
    return days
  }, [events])

  return (
    <Section className="pt-0">
      <SectionHeading
        title={heading}
        action={
          linkLabel && linkHref ? (
            <Link
              href={linkHref}
              className="link-underline inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-display text-xs uppercase tracking-wider text-accent max-sm:text-[10px]"
            >
              {linkLabel}
              <ArrowRight className="h-3 w-3 max-sm:w-2.5 max-sm:h-2.5" />
            </Link>
          ) : undefined
        }
        className="mb-5 lg:mb-6"
      />

      <Slider cols={{ base: 1, [410]: 2, sm: 2, md: 3, lg: 4, xl: 5 }}>
        {cardVariant === "cell"
          ? groupedByDay.map((day) => (
              <EventDayCard key={day.events[0].id} events={day.events} />
            ))
          : events.map((event) => (
              <EventCard key={event.id} event={event} variant="carousel" />
            ))}
      </Slider>
    </Section>
  )
}
