import Link from "next/link"
import { ArrowUpRight, Clock, ExternalLink, MapPin } from "lucide-react"
import { getSiteSettings } from "@/lib/data/settings"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"
import { withLocale } from "@/lib/locale"

export async function ContactsVisit({ locale }: { locale?: string }) {
  const c = getContent(locale).contacts
  const { links, workingHours } = await getSiteSettings(locale)
  const findUsHref = withLocale("/find-us", locale)

  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.visitEyebrow}
        title={c.visitTitle}
        accent={c.visitAccent}
        action={
          <Link
            href={findUsHref}
            className="inline-flex items-center gap-2 rounded-full border border-border-soft px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-white/70 transition-colors hover:border-accent hover:text-accent"
          >
            {c.routeTitle}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        <Link
          href={findUsHref}
          className="group relative flex min-h-[11rem] flex-col justify-between overflow-hidden rounded-card border border-border-soft bg-surface/50 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-card-glow-hover sm:p-5"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/10 opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
          />

          <span className="relative flex items-start justify-between gap-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent ring-1 ring-inset ring-accent/15 sm:h-11 sm:w-11 sm:rounded-xl">
              <MapPin className="h-3.5 w-3.5 sm:h-5 sm:w-5" strokeWidth={1.75} />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:h-5 sm:w-5" />
          </span>

          <span className="relative mt-3 block sm:mt-6">
            <span className="eyebrow block text-[9px] tracking-[0.2em] sm:text-[11px] sm:tracking-[0.35em]">{c.pageLabel}</span>
            <span className="mt-1 block font-display text-sm font-bold uppercase leading-tight tracking-wide text-white transition-colors group-hover:text-accent sm:text-xl">
              {c.pageTitle}
            </span>
            <span className="mt-1 block text-[9px] leading-snug text-white/50 sm:mt-2 sm:text-xs sm:leading-relaxed">
              {links.address} · {c.facts.addressValue}
            </span>
            <span className="mt-1.5 inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide text-accent sm:mt-3 sm:gap-1.5 sm:text-xs">
              {c.openPage}
              <ArrowUpRight className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
            </span>
          </span>
        </Link>

        <div className="relative flex min-h-[11rem] flex-col justify-between overflow-hidden rounded-card border border-border-soft bg-surface/50 p-3.5 sm:p-5">
          <span
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/10 blur-3xl"
          />

          <div className="relative flex items-center gap-2 text-accent">
            <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.75} />
            <span className="font-display text-[9px] font-bold uppercase tracking-wide sm:text-xs sm:tracking-widest">
              {c.hoursTitle}
            </span>
          </div>

          <div className="relative mt-3 sm:mt-5">
            <p className="font-display text-3xl font-extrabold uppercase leading-none text-accent sm:text-5xl">
              24/7
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-wide text-white/70 sm:mt-2 sm:text-sm">
              {workingHours.daily.label}
            </p>
          </div>

          <p className="relative mt-2.5 border-t border-border-soft pt-2 text-[9px] text-white/50 sm:mt-4 sm:pt-3 sm:text-xs">
            {c.kitchenNote}
          </p>
        </div>

        <div className="relative min-h-[20rem] overflow-hidden rounded-card border border-border-soft bg-surface/40 sm:min-h-[22rem] col-span-2">
          <iframe
            src={links.googleMapsEmbed}
            title={c.mapTitle}
            className="absolute inset-0 h-full w-full"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

          <div className="absolute right-3 top-3 z-10 flex flex-wrap justify-end gap-2">
            <a
              href={links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3.5 py-2 font-display text-[10px] font-bold uppercase tracking-wider text-black shadow-lg transition-colors hover:bg-accent-hover sm:text-xs"
            >
              Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={links.yandexMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-black/60 px-3.5 py-2 font-display text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:border-accent hover:text-accent sm:text-xs"
            >
              {c.yandexMaps}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="pointer-events-none absolute bottom-3 left-3 z-10 max-w-[calc(100%-1.5rem)]">
            <p className="max-w-full truncate rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[10px] uppercase tracking-wider text-white/70 backdrop-blur-md">
              {links.address}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
