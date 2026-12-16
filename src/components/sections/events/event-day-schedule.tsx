import Link from "next/link"
import { CalendarDays, ChevronRight } from "lucide-react"
import { EventsPreview } from "./events-preview"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import type { EventItem } from "@/types"
import { getDictionary } from "@/i18n/get-dictionary"
import { getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"

interface EventDayScheduleProps {
  events: EventItem[]
  currentSlug: string
  locale?: string
}

export function EventDaySchedule({ events, currentSlug, locale }: EventDayScheduleProps) {
  const l = getLocale(locale)
  const dict = getDictionary(l)
  const pluralEvents = (n: number) => {
    const rule = new Intl.PluralRules(l).select(n)
    return dict.eventsUi.eventPlural[rule as keyof typeof dict.eventsUi.eventPlural] ?? dict.eventsUi.eventPlural.other ?? ""
  }
  const current = events.find((event) => event.slug === currentSlug)
  if (!current) return null

  const dayEvents = events.filter((event) => event.dayOfWeek === current.dayOfWeek)
  const restOfWeek = events.filter((event) => event.dayOfWeek !== current.dayOfWeek)
  const hasMoreToday = dayEvents.length > 1
  const [first] = dayEvents

  return (
    <>
      {hasMoreToday && (
        <Section className="pt-0">
          <SectionHeading
            title={`${dict.eventsUi.moreOnDay} ${dict.weekdays[first.dayOfWeek] ?? first.dayOfWeek}`}
            action={
              <span className="flex items-center gap-2 font-display text-xs uppercase tracking-wider text-white/45">
                <CalendarDays className="h-4 w-4 text-accent" strokeWidth={2} />
                {first.month} {first.date} · {dayEvents.length} {pluralEvents(dayEvents.length)}
              </span>
            }
            className="mb-5 lg:mb-6"
          />

          <div className="flex flex-col gap-2 rounded-card border border-border-soft bg-surface/40 p-4 sm:p-5">
            {dayEvents.map((event) => {
              const isCurrent = event.slug === currentSlug

              if (isCurrent) {
                return (
                  <div
                    key={event.id}
                    className="flex items-center gap-3 rounded-xl border border-accent/40 bg-accent/10 px-3 py-3"
                  >
                    <span className="shrink-0 font-display text-xs font-semibold uppercase tracking-wider text-accent">
                      {event.time}
                    </span>
                    <span className="min-w-0 truncate font-display text-sm font-bold uppercase leading-tight text-white/70">
                      {event.title}
                    </span>
                    {event.admission === "free" && (
                      <span className="hidden shrink-0 rounded-sm border border-accent/30 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-accent sm:inline-flex">
                        {dict.eventsUi.freeEntry}
                      </span>
                    )}
                    <span className="ml-auto shrink-0 rounded-sm bg-accent px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-wider text-black">
                      {dict.eventsUi.youAreViewing}
                    </span>
                  </div>
                )
              }

              return (
                <Link
                  key={event.id}
                  href={withLocale(`/events/${event.slug}`, l)}
                  className="group/chip flex items-center gap-3 rounded-xl border border-border-soft/60 bg-black/30 px-3 py-3 transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                >
                  <span className="shrink-0 font-display text-xs font-semibold uppercase tracking-wider text-accent">
                    {event.time}
                  </span>
                  <span className="min-w-0 truncate font-display text-sm font-bold uppercase leading-tight text-white transition-colors duration-200 group-hover/chip:text-accent">
                    {event.title}
                  </span>
                  {event.admission === "free" && (
                    <span className="hidden shrink-0 rounded-sm border border-accent/30 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-accent sm:inline-flex">
                      {dict.eventsUi.freeEntry}
                    </span>
                  )}
                  <ChevronRight
                    className="ml-auto h-4 w-4 shrink-0 text-white/45 transition-colors duration-200 group-hover/chip:text-accent"
                    strokeWidth={2}
                  />
                </Link>
              )
            })}
          </div>
        </Section>
      )}

      {restOfWeek.length > 0 && (
        <EventsPreview
          title={dict.eventsUi.allWeek}
          events={restOfWeek}
          cardVariant="cell"
        />
      )}
    </>
  )
}
