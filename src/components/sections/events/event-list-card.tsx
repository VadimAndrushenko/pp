import Image from "next/image"
import Link from "next/link"
import { CalendarDays, ChevronRight, Clock, Ticket } from "lucide-react"

import type { EventItem } from "@/types"
import { useDictionary, useLocale } from "@/components/providers/locale-provider"
import { withLocale } from "@/lib/locale"

/** Общий вид бейджей: крупно на десктопе, постепенно мельче к мобильному */
const CHIP =
  "px-2.5 py-1 max-sm:px-1.5 max-sm:py-0.5 text-[11px] max-lg:text-[10px] max-md:text-[9px] max-sm:text-[8px] font-bold uppercase tracking-widest whitespace-nowrap backdrop-blur-md transition-all duration-300 ease-out group-hover:scale-[1.06] group-hover:brightness-125"

export function EventListCard({ event }: { event: EventItem }) {
  const dict = useDictionary()
  const locale = useLocale()
  // Цвет из админки, иначе — фирменный из CSS-переменной --color-accent
  const accent = event.accentColor?.trim() || "var(--color-accent)"

  return (
    <Link
      href={withLocale(`/events/${event.slug}`, locale)}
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
              {dict.eventsUi.freeEntry}
            </span>
          ) : (
            <span className={`rounded-full bg-surface/60 border border-border-soft text-white ${CHIP}`}>
              <Ticket className="mr-1 max-sm:mr-0.5 inline h-3.5 w-3.5 max-sm:h-3 max-sm:w-3" /> {dict.eventsUi.paidShort}
            </span>
          )}
        </div>

        {/* day/time floating tag */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="text-white/60 text-[10px] max-sm:text-[8px] uppercase tracking-[0.25em] whitespace-nowrap">
              {event.scheduleType === "recurring" ? dict.eventsUi.every : dict.eventsUi.once}
            </div>
            <div className="mt-1 text-white text-xl max-sm:text-base font-bold uppercase leading-none truncate">
              {dict.weekdays[event.dayOfWeek] ?? event.dayOfWeek}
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
              {dict.eventsUi.more}
            </span>
            <ChevronRight className="h-3.5 w-3.5 max-sm:h-3 max-sm:w-3 transition-transform duration-300 ease-out group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}
