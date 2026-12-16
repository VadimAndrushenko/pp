"use client"

import Link from "next/link"
import Slider from "@/components/ui/Slider"
import { ArrowRight, Play, Calendar } from "lucide-react"
import type { GalleryReleaseItem } from "@/lib/transformData/galleryReleasesTransform"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { useContent, useLocale } from "@/components/providers/locale-provider"
import { INTL_LOCALE, getLocale } from "@/i18n/config"

interface GalleryReleasesPreviewProps {
  title?: string
  items: GalleryReleaseItem[]
  linkHref?: string
  linkLabel?: string
}

function splitDateKey(dateKey: string, locale: string) {
  const date = new Date(`${dateKey}T00:00:00`)
  if (Number.isNaN(date.getTime())) return { day: dateKey, month: "" }
  const day = String(date.getDate()).padStart(2, "0")
  const month = date
    .toLocaleDateString(INTL_LOCALE[getLocale(locale)], { month: "short" })
    .replace(/\./g, "")
    .toUpperCase()
  return { day, month }
}

export function GalleryReleasesPreview({
  title,
  items,
  linkHref,
  linkLabel,
}: GalleryReleasesPreviewProps) {
  const content = useContent().main
  const locale = useLocale()
  const heading = title ?? content.galleryTitle
  const linkText = linkLabel ?? content.viewAll
  return (
    <Section className="pt-0">
      <SectionHeading
        title={heading}
        action={
          linkHref ? (
            <Link
              href={linkHref}
              className="link-underline inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-display text-xs uppercase tracking-wider text-accent"
            >
              {linkText}
              <ArrowRight className="h-3 w-3" />
            </Link>
          ) : undefined
        }
        className="mb-5 lg:mb-6"
      />

      <Slider cols={{ base: 1, [410]: 2, sm: 2, md: 3, lg: 4, xl: 5 }} gap="1rem">
        {items.map((item) => {
          const { day, month } = splitDateKey(item.dateKey, locale)
          return (
            <a
              key={item.id}
              href={item.href}
              className="group w-full border border-transparent transition-[translate,transform,box-shadow,border-color] duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-accent)_35%,transparent)] [@media(hover:hover)]:hover:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded-card cursor-pointer"
            >
              <div className="relative w-full aspect-[4/5] rounded-card overflow-hidden bg-surface">
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                <div className="absolute top-2 left-2 bg-black/80 rounded-md px-2 py-1.5 text-center min-w-[44px]">
                  <div className="text-base font-display font-bold leading-none text-white">
                    {day}
                  </div>
                  <div className="text-[9px] uppercase tracking-wide text-white/45 mt-0.5">
                    {month}
                  </div>
                </div>

                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black/60 rounded-full w-12 h-12 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                      <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 pb-3 px-2 text-center">
                <h3 className="text-sm font-display font-bold uppercase leading-snug text-white line-clamp-2 min-h-[2.2em]">
                  {item.title}
                </h3>
                {item.dateLabel && (
                  <div className="flex items-center justify-center gap-1 mt-1.5 text-xs text-white/45 uppercase tracking-wide">
                    <Calendar className="w-3 h-3 shrink-0" />
                    <span>{item.dateLabel}</span>
                  </div>
                )}
              </div>
            </a>
          )
        })}
      </Slider>
    </Section>
  )
}