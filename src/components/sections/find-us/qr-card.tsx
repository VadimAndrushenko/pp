import Image from "next/image"
import { getContent } from "@/i18n/content/get-content"

interface QrCardProps {
  href: string
  label: string
  dotColor: string
  src: string
  alt: string
  locale?: string
}

export function QrCard({ href, label, dotColor, src, alt, locale }: QrCardProps) {
  const c = getContent(locale).findUs
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-border-soft bg-surface/40 p-2 transition hover:border-accent lg:flex-row lg:gap-3 lg:p-4"
    >
      <div className="relative aspect-square h-auto w-full shrink-0 overflow-hidden rounded-lg border border-border-soft bg-white lg:h-32 lg:w-32">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1023px) 45vw, 8rem"
          className="object-contain max-lg:object-contain"
        />
      </div>
      <div className="flex flex-col items-center lg:items-start">
        <div className="flex items-center gap-1.5 lg:gap-2">
          <span className="h-1.5 w-1.5 rounded-full lg:h-2 lg:w-2" style={{ backgroundColor: dotColor }} />
          <span className="text-[9px] uppercase tracking-widest text-white/60 lg:text-xs">
            {c.qrScan}
          </span>
        </div>
        <span className="mt-0.5 break-words text-center text-[11px] font-bold uppercase leading-tight text-white transition-colors group-hover:text-accent sm:text-sm lg:text-left lg:text-base">
          {label}
        </span>
      </div>
    </a>
  )
}
