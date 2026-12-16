import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"
import { withLocale } from "@/lib/locale"

const cardImages = ["/images/hookah/menu-cover.webp", "/images/hookah/delivery-cover.webp"]
const cardHrefs = ["/menu/hookah.pdf", "/hookah/out"]

export function HookahMenuCards({ locale }: { locale?: string }) {
  const c = getContent(locale).hookah.menuCards
  const cards = c.items.map((item, index) => ({
    ...item,
    image: cardImages[index],
    href: index === 0 ? cardHrefs[0] : withLocale(item.href, locale),
  }))
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.eyebrow}
        title={c.title}
        accent={c.accent}
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-2 gap-x-14 gap-y-5 max-md:grid-cols-1 max-lg:gap-x-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group relative aspect-[4/2.3] overflow-hidden rounded-card border border-border-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-card-glow-hover"
          >
            <Image
              src={card.image}
              alt={card.title}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
            
            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start gap-3 p-5 sm:p-6">
              <div>
                <h3 className="font-display text-base font-bold uppercase tracking-tight text-white transition-colors group-hover:text-accent md:text-lg lg:text-xl">
                  {card.title}
                </h3>
                <p className="mt-1.5 max-w-[300px] text-[11px] text-white/65 sm:text-[10px] md:text-[11px] lg:text-xs">
                  {card.subtitle}
                </p>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-black/30 px-3.5 py-1.5 font-display text-[9px] uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-black md:text-[10px] lg:text-[11px]">
                {card.buttonLabel}
                <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1 md:h-3.5 md:w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  )
}
