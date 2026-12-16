import { Mic, Music2, Sparkles } from "lucide-react"
import { Section } from "@/components/ui/section"
import { getContent } from "@/i18n/content/get-content"

const EQUALIZER = [24, 42, 18, 56, 34, 68, 28, 48, 20, 60, 38, 52, 26, 44, 16, 58]

export function EventBanner({ locale }: { locale?: string }) {
  const content = getContent(locale).eventDetail
  return (
    <Section className="pt-0">
      <div className="relative isolate overflow-hidden rounded-card border border-white/10 bg-[#080808]">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-16 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-accent/25 blur-[70px] sm:-left-28 sm:h-80 sm:w-80 sm:blur-[110px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-[60px] sm:-right-16 sm:-top-24 sm:h-72 sm:w-72 sm:blur-[100px]"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:44px_44px]"
        />

        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[6rem] font-extrabold uppercase leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.06)] sm:text-[9rem] lg:text-[12rem]"
        >
          Karaoke
        </span>

        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        />

        <div className="relative z-10 flex items-center justify-between gap-3 p-4 sm:gap-6 sm:p-8 lg:p-12">
          <div className="min-w-0 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent backdrop-blur-sm">
              <Music2 className="h-3.5 w-3.5" strokeWidth={2} />
              after party
            </span>

            <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:mt-6 sm:text-xs sm:tracking-[0.26em]">
              {content.afterProgram}
            </p>

            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-5xl lg:text-7xl">
              {content.karaoke}
              <br />
              <span className="text-accent">{content.andDance}</span>
            </h2>

            <p className="mt-5 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-white/85 sm:text-lg lg:text-xl">
              <Sparkles className="h-4 w-4 shrink-0 text-accent sm:h-5 sm:w-5" strokeWidth={2} />
              {content.untilMorning}
            </p>
          </div>

          <div className="relative flex shrink-0 items-center justify-center">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-accent/25 bg-black/40 shadow-[0_0_28px_-10px_var(--color-accent)] sm:h-32 sm:w-32 sm:shadow-[0_0_50px_-12px_var(--color-accent)] lg:h-44 lg:w-44">
              <div className="absolute inset-1.5 rounded-full border border-white/10 sm:inset-3" />
              <div className="absolute inset-4 rounded-full border border-accent/20 sm:inset-8" />
              <div className="absolute inset-6 hidden rounded-full border border-white/5 sm:block sm:inset-12" />
              <Mic className="relative h-8 w-8 text-accent sm:h-10 sm:w-10 lg:h-14 lg:w-14" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        <div className="relative z-10 flex h-10 items-end gap-1.5 px-4 pb-4 sm:h-14 sm:gap-2 sm:px-8 sm:pb-8 lg:px-12 lg:pb-10">
          {EQUALIZER.map((height, index) => (
            <span
              key={index}
              className="w-1.5 rounded-full bg-gradient-to-t from-accent/10 to-accent/70 sm:w-2"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
