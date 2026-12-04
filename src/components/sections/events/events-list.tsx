"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

import type { EventItem } from "@/types"
import { DAY_FILTERS, isDayParam } from "@/config/events"
import { Section } from "@/components/ui/section"
import { DayFilter } from "./day-filter"
import { EventListCard } from "./event-list-card"
import { EventsEmptyState } from "./events-empty-state"

export function EventsList({ events }: { events: EventItem[] }) {
  const pathname = usePathname()
  const [activeParam, setActiveParam] = useState<string>("all")

  useEffect(() => {
    const sync = () => {
      const day = new URLSearchParams(window.location.search).get("day")
      setActiveParam(isDayParam(day) ? day : "all")
    }
    sync()
    window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [])

  const selectDay = (param: string) => {
    const url = param === "all" ? pathname : `${pathname}?day=${param}`
    window.history.pushState(null, "", url)
    setActiveParam(param)
  }

  const activeDay = DAY_FILTERS.find((item) => item.param === activeParam) ?? DAY_FILTERS[0]
  const dayIndex = new Map<string, number>(DAY_FILTERS.map((item, index) => [item.label, index]))
  const visibleEvents = (activeDay.param === "all"
    ? events
    : events.filter((event) => event.dayOfWeek === activeDay.label)
  )
    .slice()
    .sort((a, b) => (dayIndex.get(a.dayOfWeek) ?? 0) - (dayIndex.get(b.dayOfWeek) ?? 0))

  return (
    <>
      <DayFilter activeParam={activeParam} onSelect={selectDay} />

      <Section className="pt-5 lg:pt-6">
        {visibleEvents.length === 0 ? (
          <EventsEmptyState onReset={() => selectDay("all")} />
        ) : (
          <div className="grid gap-5 md:gap-7 grid-cols-1 min-[460px]:grid-cols-2 lg:grid-cols-3 items-stretch">
            {visibleEvents.map((event) => (
              <EventListCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </Section>
    </>
  )
}
