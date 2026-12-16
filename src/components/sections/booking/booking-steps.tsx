import { AlarmClock, CalendarHeart } from "lucide-react"

import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"

export function BookingSteps({ locale }: { locale?: string }) {
  const c = getContent(locale).booking
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.stepsEyebrow}
        title={c.stepsTitle}
        accent={c.stepsAccent}
        className="mb-5 lg:mb-6"
      />

      <div className="accent-panel p-6 sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute inset-0 rounded-card shadow-[inset_0_0_60px_color-mix(in_srgb,var(--color-accent)_12%,transparent)]" />
        <div className="relative">
          <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {c.steps.map(({ title, description }, index) => (
              <li key={title}>
                <span className="font-display text-4xl font-bold text-accent drop-shadow-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-display text-base font-bold uppercase tracking-wide text-white">
                  {title}
                </p>
                <p className="mt-1.5 text-sm text-white/60">{description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-4 border-t border-border-soft pt-5 text-sm text-white/55">
            <span className="flex items-center gap-2">
              <AlarmClock className="h-4 w-4 text-accent" strokeWidth={1.75} />
              {c.stepsFooterHours}
            </span>
            <span className="flex items-center gap-2">
              <CalendarHeart className="h-4 w-4 text-accent" strokeWidth={1.75} />
              {c.stepsFooterEvents}
            </span>
          </div>
        </div>
      </div>
    </Section>
  )
}
