import Link from "next/link"
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react"
import { getContent } from "@/i18n/content/get-content"
import { withLocale } from "@/lib/locale"

interface BookingContactAsideProps {
  whatsapp: string
  telegram: string
  phone: string
  phoneHref: string
  addressFull: string
  googleMaps: string
  locale?: string
}

export function BookingContactAside({
  whatsapp,
  telegram,
  phone,
  phoneHref,
  addressFull,
  googleMaps,
  locale,
}: BookingContactAsideProps) {
  const c = getContent(locale).booking
  return (
    <aside className="flex flex-col gap-4">
      <div className="rounded-card border border-border-soft bg-surface/60 p-6 backdrop-blur-sm">
        <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">
          {c.asideTitle}
        </h2>
        <p className="mt-2 text-sm text-white/60">
          {c.asideText}
        </p>

        <div className="mt-5 flex flex-col gap-3">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-border-soft px-4 py-3 transition-all duration-300 hover:border-[#25D366] hover:text-[#25D366]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366]/15">
              <MessageCircle className="h-4 w-4 text-[#25D366]" strokeWidth={2} />
            </span>
            <span className="text-sm font-semibold">WhatsApp</span>
          </a>

          <a
            href={telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-border-soft px-4 py-3 transition-all duration-300 hover:border-[#229ED9] hover:text-[#229ED9]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#229ED9]/15">
              <MessageCircle className="h-4 w-4 text-[#229ED9]" strokeWidth={2} />
            </span>
            <span className="text-sm font-semibold">Telegram</span>
          </a>

          <a
            href={phoneHref}
            className="flex items-center gap-3 rounded-xl border border-border-soft px-4 py-3 transition-all duration-300 hover:border-accent hover:text-accent"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10">
              <Phone className="h-4 w-4 text-accent" strokeWidth={2} />
            </span>
            <span className="text-sm font-semibold">{phone}</span>
          </a>
        </div>
      </div>

      <div className="rounded-card border border-border-soft bg-surface/60 p-6 backdrop-blur-sm">
        <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">
          {c.asideAddress}
        </h2>
        <p className="mt-3 flex items-start gap-2.5 text-sm text-white/65">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
          {addressFull}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link
            href={withLocale("/find-us", locale)}
            className="group inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/15 hover:shadow-[0_0_22px_-6px_var(--color-accent)] active:translate-y-0"
          >
            {c.asideRoute}
            <MapPin
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </Link>

          <a
            href={googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-border-soft px-3 py-1.5 text-xs font-semibold text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.04] hover:text-white active:translate-y-0"
          >
            {c.asideMaps}
            <ExternalLink
              className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </a>
        </div>
      </div>
    </aside>
  )
}
