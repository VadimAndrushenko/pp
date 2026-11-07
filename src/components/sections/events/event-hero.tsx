import { CalendarDays, Clock, Ticket } from "lucide-react"
import type { EventItem } from "@/types"
import { PageHero } from "@/components/ui/page-hero"

interface EventHeroProps {
  event: Pick<EventItem, "dayOfWeek" | "time" | "title" | "image" | "imageLarge" | "admission">
  titleLine1: string
  titleLine2?: string
  titleLine3?: string
  subtitle: string
}

export function EventHero({
  event,
  titleLine1,
  titleLine2,
  titleLine3,
  subtitle,
}: EventHeroProps) {
  return (
    <PageHero
      breadcrumb={[{ label: "События", href: "/events" }, { label: event.title }]}
      eyebrow={`${event.dayOfWeek} · ${event.time}`}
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
        { icon: <CalendarDays className="h-4 w-4" strokeWidth={1.75} />, label: "Когда", value: event.dayOfWeek },
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: "Начало", value: event.time },
        {
          icon: <Ticket className="h-4 w-4" strokeWidth={1.75} />,
          label: "Вход",
          value: event.admission === "free" ? "Свободный" : "Платный",
        },
      ]}
      media={{
        src: event.imageLarge || event.image || "/images/events/monday-afterparty.webp",
        alt: event.title,
        priority: true,
      }}
      mediaBottomFade
    />
  )
}
