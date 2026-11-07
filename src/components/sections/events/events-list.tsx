"use client"

import { Fragment, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { CalendarDays, ChevronRight, Clock, Sparkles, Ticket } from "lucide-react"
import type { EventItem } from "@/types"
import { Section } from "@/components/ui/section"

const DAY_FILTERS = [
  { param: "all", label: "Все дни" },
  { param: "mon", label: "Понедельник" },
  { param: "tue", label: "Вторник" },
  { param: "wed", label: "Среда" },
  { param: "thu", label: "Четверг" },
  { param: "fri", label: "Пятница" },
  { param: "sat", label: "Суббота" },
  { param: "sun", label: "Воскресенье" },
] as const

const DAY_PARAMS = DAY_FILTERS.map((day) => day.param)

/** Общий вид бейджей: крупно на десктопе, постепенно мельче к мобильному */
const CHIP =
  "px-2.5 py-1 max-sm:px-1.5 max-sm:py-0.5 text-[11px] max-lg:text-[10px] max-md:text-[9px] max-sm:text-[8px] font-bold uppercase tracking-widest whitespace-nowrap backdrop-blur-md transition-all duration-300 ease-out group-hover:scale-[1.06] group-hover:brightness-125"

const isDayParam = (value: string | null): value is (typeof DAY_PARAMS)[number] =>
  !!value && DAY_PARAMS.includes(value as (typeof DAY_PARAMS)[number])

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
      {/* DAY FILTER */}
      <Section className="pb-0 pt-0">
        <div className="relative w-full overflow-hidden rounded-card border border-white/10 bg-gradient-to-br from-white/[0.06] via-surface/45 to-surface/20 px-2 py-1.5 pb-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md sm:px-2.5 sm:py-2 sm:pb-2.5">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
          />

          <div
            role="group"
            aria-label="Фильтр событий по дням"
            className="flex snap-x snap-mandatory gap-1 overflow-x-auto overscroll-x-contain scroll-smooth pb-1.5 pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.12)_transparent] [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb:hover]:bg-accent/30 sm:gap-2 sm:pb-2 lg:gap-2.5"
          >
            {DAY_FILTERS.map(({ param, label }, index) => {
              const active = param === activeParam
              return (
                <Fragment key={param}>
                  {index === 1 && (
                    <span
                      aria-hidden
                      className="mx-1 h-7 w-px shrink-0 self-center bg-white/20 sm:mx-2"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => selectDay(param)}
                    aria-pressed={active}
                    className={[
                      "shrink-0 snap-start whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide transition-all duration-300 sm:px-3.5 sm:py-1.5 sm:text-[11px] md:px-4 md:py-2 md:text-xs",
                      active
                        ? "border-accent bg-accent text-black shadow-[0_0_24px_color-mix(in_srgb,var(--color-accent)_45%,transparent)]"
                        : param === "all"
                          ? "border-white/20 bg-white/[0.04] text-white/75 hover:border-accent/60 hover:text-white"
                          : "border-transparent text-white/55 hover:bg-white/[0.06] hover:text-white",
                    ].join(" ")}
                  >
                    {label}
                  </button>
                </Fragment>
              )
            })}
          </div>
        </div>
      </Section>

      {/* GRID */}
      <Section className="pt-5 lg:pt-6">
          {visibleEvents.length === 0 ? (
            <EmptyState onReset={() => selectDay("all")} />
          ) : (
            <div className="grid gap-5 md:gap-7 grid-cols-1 min-[460px]:grid-cols-2 lg:grid-cols-3 items-stretch">
              {visibleEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
      </Section>
    </>
  )
}

/* ─────────────────────────  CARD  ───────────────────────── */

function EventCard({ event }: { event: EventItem }) {
  // Цвет из админки, иначе — фирменный из CSS-переменной --color-accent
  const accent = event.accentColor?.trim() || "var(--color-accent)"

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border-soft bg-surface/40 transition-[translate,transform,box-shadow,border-color] duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[var(--accent-border)]"
      style={
        {
          "--accent": accent,
          "--accent-glow": `color-mix(in srgb, ${accent} 33%, transparent)`,
          "--accent-soft": `color-mix(in srgb, ${accent} 12%, transparent)`,
          "--accent-border": `color-mix(in srgb, ${accent} 40%, transparent)`,
        } as React.CSSProperties
      }
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-card opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: "0 0 40px 0 var(--accent-glow), inset 0 0 40px 0 var(--accent-soft)" }}
      />

      {/* image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
        {event.image ? (
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[var(--accent-glow)] to-black" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        {/* badges over image */}
        <div className="absolute left-4 top-4 right-4 flex flex-nowrap gap-2">
          <span
            className={`rounded-full ${CHIP}`}
            style={{
              backgroundColor: "var(--accent-soft)",
              color: accent,
              border: "1px solid var(--accent-border)",
            }}
          >
            {event.category}
          </span>
          {event.admission === "free" ? (
            <span
              className={`rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 ${CHIP}`}
            >
              Вход свободный
            </span>
          ) : (
            <span className={`rounded-full bg-surface/60 border border-border-soft text-white ${CHIP}`}>
              <Ticket className="mr-1 max-sm:mr-0.5 inline h-3.5 w-3.5 max-sm:h-3 max-sm:w-3" /> Платно
            </span>
          )}
        </div>

        {/* day/time floating tag */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="text-white/60 text-[10px] max-sm:text-[8px] uppercase tracking-[0.25em] whitespace-nowrap">
              {event.scheduleType === "recurring" ? "Каждый" : "Разово"}
            </div>
            <div className="mt-1 text-white text-xl max-sm:text-base font-bold uppercase leading-none truncate">
              {event.dayOfWeek}
            </div>
          </div>
          <div
            className="shrink-0 rounded-2xl border px-3 py-2 text-sm max-sm:text-xs font-bold whitespace-nowrap backdrop-blur-md"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--accent-glow)",
              color: accent,
            }}
          >
            <Clock className="mr-1 max-sm:mr-0.5 max-sm:mt-0 inline h-3.5 w-3.5 max-sm:h-2.5 max-sm:w-2.5" />
            {event.time}
          </div>
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-5 max-sm:p-3 md:p-6">
        <h3 className="text-xl max-sm:text-base md:text-2xl font-black uppercase leading-tight tracking-tight">
          {event.title}
        </h3>
        {event.tagline && (
          <p className="mt-1 text-sm max-sm:text-xs uppercase tracking-widest" style={{ color: accent }}>
            {event.tagline}
          </p>
        )}

        {/* meta */}
        <div className="mt-5 flex items-center justify-between border-t border-border-soft/60 pt-4 pb-2 max-sm:pb-1 md:pb-3">
          <div className="flex items-center gap-2 max-sm:gap-1 text-xs max-sm:text-[8px] text-white/60">
            <CalendarDays className="h-4 w-4 max-sm:h-3 max-sm:w-3 text-accent" />
            <span className="uppercase tracking-wider">
              {event.date} · {event.month}
            </span>
          </div>
          <span
            className="inline-flex items-center gap-1 max-sm:gap-0.5 text-xs max-sm:text-[8px] font-bold uppercase tracking-widest"
            style={{ color: accent }}
          >
            <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100">
              Подробнее
            </span>
            <ChevronRight className="h-3.5 w-3.5 max-sm:h-3 max-sm:w-3 transition-transform duration-300 ease-out group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}

/* ─────────────────────────  EMPTY  ───────────────────────── */

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="mx-auto max-w-xl rounded-card border border-border-soft bg-surface/40 p-10 text-center">
      <Sparkles className="mx-auto h-10 w-10 text-accent" />
      <h3 className="mt-4 text-2xl font-black uppercase">Пока пусто</h3>
      <p className="mt-2 text-white/60">
        В этой категории мероприятий нет. Загляните позже — календарь обновляется каждую
        неделю.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-black font-semibold px-5 py-2.5 uppercase tracking-wider text-sm transition"
      >
        Все события
      </button>
    </div>
  )
}
