import { Card } from "./card"
import { Badge } from "./badge"
import type { EventItem } from "@/types"
import { Clock, ChevronRight } from "lucide-react"
import { useDictionary, useLocale } from "@/components/providers/locale-provider"
import { withLocale } from "@/lib/locale"

interface EventCardProps {
  event: EventItem
  variant?: "full" | "compact" | "carousel"
}

export function EventCard({ event, variant = "full" }: EventCardProps) {
  const dict = useDictionary()
  const locale = useLocale()
  const day = dict.weekdays[event.dayOfWeek] ?? event.dayOfWeek
  if (variant === "compact") {
    return (
      <Card as="a" href={withLocale(`/events/${event.slug}`, locale)} className="flex flex-col gap-3 min-w-[200px]">
        <div className="text-center">
          <div className="text-2xl font-display font-bold text-accent">{event.date}</div>
          <div className="text-xs text-white/45 uppercase">{event.month}</div>
        </div>
        <div className="relative w-full h-24 rounded-sm overflow-hidden">
          {event.image && (
            <img
              src={event.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <h4 className="text-sm font-display uppercase text-white">{event.title}</h4>
        <div className="flex items-center gap-1 text-xs text-white/45">
          <Clock className="w-3 h-3" />
          <span>{day}, {event.time}</span>
        </div>
      </Card>
    )
  }

  if (variant === "carousel") {
    return (
      <a
        href={withLocale(`/events/${event.slug}`, locale)}
        className="group w-full border border-transparent transition-[translate,transform,box-shadow,border-color] duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-accent)_35%,transparent)] [@media(hover:hover)]:hover:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded-card cursor-pointer"
      >
        <div className="relative w-full aspect-[4/5] rounded-card overflow-hidden bg-surface">
          {event.image && (
            <img
              src={event.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain"
            />
          )}

          <div className="absolute top-2 left-2 bg-black/80 rounded-md px-2 py-1.5 text-center min-w-[44px]">
            <div className="text-base font-display font-bold leading-none text-white">
              {event.date}
            </div>
            <div className="text-[9px] uppercase tracking-wide text-white/45 mt-0.5">
              {event.month}
            </div>
          </div>
        </div>

        <div className="pt-3 pb-3 px-2 text-center">
          <h3 className="text-sm font-display font-bold uppercase leading-snug text-white line-clamp-2 min-h-[2.2em]">
            {event.title}
          </h3>
          <div className="flex items-center justify-center gap-1 mt-1.5 text-xs text-white/45 uppercase tracking-wide">
            <Clock className="w-3 h-3 shrink-0" />
            <span>{day}, {event.time}</span>
          </div>
        </div>
      </a>
    )
  }

  /* FULL variant (events page) */
  return (
    <Card as="a" href={withLocale(`/events/${event.slug}`, locale)} className="grid grid-cols-[auto_1fr_auto] gap-4 max-md:grid-cols-[1fr_auto] items-start">
      <div className="col-span-1 col-start-2 max-md:col-span-2 max-md:col-start-auto">
        <div className="w-full h-36 rounded-sm overflow-hidden mb-3 relative">
          {event.image && (
            <img
              src={event.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          )}
          <Badge variant="accent" className="absolute top-2 left-2">
            {event.category}
          </Badge>
        </div>
        <h3 className="text-base font-display uppercase text-white mb-1">
          {event.title}
        </h3>
        {event.tagline && (
          <p className="text-sm text-accent font-display uppercase mb-1">{event.tagline}</p>
        )}
        <div className="flex items-center gap-2 text-sm text-white/45">
          <Clock className="w-5 h-5 text-accent" strokeWidth={1.5} />
          <span>{event.time}</span>
          {event.admission === "free" && (
            <>
              <span>|</span>
              <span className="font-display uppercase tracking-wider text-accent">{dict.eventsUi.freeEntry}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-x-0 text-center min-w-[70px] max-md:flex-row max-md:justify-start max-md:gap-x-3 max-md:text-left max-md:min-w-[auto]">
        <div
          className="text-7xl font-display font-bold leading-none text-accent"
        >
          {event.date}
        </div>
        <div className="text-xl text-white uppercase mt-1 max-md:mt-0">{event.month}</div>
        <div className="text-lg text-accent mt-1 max-md:mt-0">{day}</div>
      </div>

      <ChevronRight
        className="w-5 h-5 justify-self-end self-center mt-4 max-md:mt-0 text-accent"
      />
    </Card>
  )
}
