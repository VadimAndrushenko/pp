import { AppIcon } from "@/components/ui/app-icon"
import { Section } from "@/components/ui/section"
import { getDictionary } from "@/i18n/get-dictionary"
import { getLocale } from "@/i18n/config"

interface EventInfoProps {
  time: string
  dayOfWeek: string
  locale?: string
}

export function EventInfo({ time, dayOfWeek, locale }: EventInfoProps) {
  const l = getLocale(locale)
  const dict = getDictionary(l)
  const day = dict.weekdays[dayOfWeek] ?? dayOfWeek
  const items = [
    { icon: "clock", label: dict.eventsUi.start, value: time },
    { icon: "calendar", label: dict.eventsUi.day, value: day.toUpperCase() },
    { icon: "map-pin", label: dict.eventsUi.place, value: "POIDEM POZHREM" },
    { icon: "shield-check", label: dict.eventsUi.age, value: "18+" },
  ]

  return (
    <Section className="pt-0">
      <div className="relative isolate overflow-hidden rounded-card border border-white/10 bg-[#080808] p-3 sm:p-4">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:38px_38px]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        />

        <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] via-white/[0.025] to-transparent p-3.5 sm:p-4 lg:p-5"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-accent/90 sm:h-8 sm:w-8">
                  <AppIcon name={item.icon} className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={1.75} />
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40 sm:text-[10px]">
                  {item.label}
                </span>
              </div>

              <p
                className={`mt-3 font-display font-extrabold uppercase leading-tight text-white ${
                  item.icon === "map-pin"
                    ? "text-[12px] sm:text-[13px] lg:text-base"
                    : "text-base sm:text-lg lg:text-xl"
                }`}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
