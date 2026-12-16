import { ExternalLink, MapPin } from "lucide-react"

import { Section } from "@/components/ui/section"
import { getContent } from "@/i18n/content/get-content"
import { QrCard } from "./qr-card"

interface LocationCardProps {
  address: string
  googleMaps: string
  yandexMaps: string
  googleMapsEmbed: string
  locale?: string
}

function MapQrCodes({
  googleMaps,
  yandexMaps,
  locale,
}: Pick<LocationCardProps, "googleMaps" | "yandexMaps" | "locale">) {
  const c = getContent(locale).findUs
  return (
    <>
      <QrCard
        href={googleMaps}
        label="Google Maps"
        dotColor="#4285F4"
        src="/images/contacts/qr-google.png"
        alt={c.qrGoogleAlt}
        locale={locale}
      />
      <QrCard
        href={yandexMaps}
        label={c.yandexMaps}
        dotColor="#FC3F1D"
        src="/images/contacts/qr-yandex.png"
        alt={c.qrYandexAlt}
        locale={locale}
      />
    </>
  )
}

export function LocationCard({
  address,
  googleMaps,
  yandexMaps,
  googleMapsEmbed,
  locale,
}: LocationCardProps) {
  const c = getContent(locale).findUs
  return (
    <Section className="pt-0">
      <div className="relative overflow-hidden rounded-card border border-border-soft bg-surface/40 p-4 sm:p-5 md:p-6">
        <div className="pointer-events-none absolute inset-0 rounded-card shadow-[inset_0_0_60px_color-mix(in_srgb,var(--color-accent)_10%,transparent)]" />

        <div className="relative grid items-stretch gap-4 md:gap-6 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col items-center justify-center text-center">
            <p className="eyebrow mb-2">{c.importantEyebrow}</p>
            <h2 className="font-black uppercase leading-none tracking-tight text-lg sm:text-xl md:text-2xl lg:text-4xl">
              {c.importantTitle}{" "}
              <span className="text-accent hero-accent-glow">{c.importantAccent}</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-white/70 lg:text-base">
              <span className="font-bold text-white">POIDEM POZHREM</span> {c.importantTextBefore}{" "}
              <span className="font-semibold text-white">HOLIDAY CENTER</span>,{" "}
              <span className="font-semibold text-accent">{c.importantFloor}</span>.
            </p>

            <div className="mt-4 flex min-w-0 items-center justify-center gap-2.5 rounded-xl border border-border-soft bg-surface/50 p-3 lg:p-4">
              <MapPin className="h-4 w-4 shrink-0 text-accent lg:h-5 lg:w-5" />
              <div className="min-w-0 text-left">
                <div className="text-[10px] uppercase tracking-widest text-white/50 lg:text-xs">
                  {c.addressLabel}
                </div>
                <div className="mt-0.5 break-words text-[11px] font-semibold uppercase leading-snug sm:text-xs lg:text-base">
                  {address}
                </div>
              </div>
            </div>

            <div className="mt-4 hidden w-full grid-cols-2 gap-4 lg:grid">
              <MapQrCodes googleMaps={googleMaps} yandexMaps={yandexMaps} locale={locale} />
            </div>
          </div>

          <div className="relative flex min-w-0 flex-col lg:justify-center">
            <div className="relative flex w-full flex-col overflow-hidden rounded-xl border border-border-soft transition-colors hover:border-accent lg:flex-1">
              <div className="relative aspect-[16/10] w-full bg-surface/30 lg:aspect-auto lg:min-h-0 lg:flex-1">
                <iframe
                  src={googleMapsEmbed}
                  title={c.mapTitle}
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <div className="flex min-w-0 shrink-0 items-center justify-between gap-2 border-t border-border-soft px-2.5 py-1.5">
                <span className="min-w-0 truncate text-[10px] uppercase tracking-wider text-white/60">
                  {address}
                </span>
                <a
                  href={googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-accent-hover"
                >
                  {c.openInMaps} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="mt-4 hidden w-full grid-cols-2 gap-4 max-lg:grid">
              <MapQrCodes googleMaps={googleMaps} yandexMaps={yandexMaps} locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
