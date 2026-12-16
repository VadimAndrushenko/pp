import { Fragment } from "react"

import { DAY_FILTERS } from "@/config/events"
import { Section } from "@/components/ui/section"
import { useDictionary, useContent } from "@/components/providers/locale-provider"

interface DayFilterProps {
  activeParam: string
  onSelect: (param: string) => void
}

export function DayFilter({ activeParam, onSelect }: DayFilterProps) {
  const dict = useDictionary()
  const content = useContent()
  return (
    <Section className="pb-0 pt-0">
      <div className="relative w-full overflow-hidden rounded-card border border-white/10 bg-gradient-to-br from-white/[0.06] via-surface/45 to-surface/20 px-2 py-1.5 pb-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md sm:px-2.5 sm:py-2 sm:pb-2.5">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
        />

        <div
          role="group"
          aria-label={dict.eventsUi.dayFilterAria}
          className="flex snap-x snap-mandatory gap-1 overflow-x-auto overscroll-x-contain scroll-smooth pb-1.5 pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.12)_transparent] [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb:hover]:bg-accent/30 sm:gap-2 sm:pb-2 lg:gap-2.5"
        >
          {DAY_FILTERS.map(({ param, label }, index) => {
            const displayLabel = param === "all" ? content.events.dayFilterAll : (dict.weekdays[label] ?? label)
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
                  onClick={() => onSelect(param)}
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
                  {displayLabel}
                </button>
              </Fragment>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
