import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { Gem, Cherry } from "lucide-react"
import Slider from "@/components/ui/Slider"

const hookahPrice = ["/images/hookah/light.webp", "/images/hookah/medium.webp", "/images/hookah/strong.webp"]

export function HookahPrices() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="цены"
        title="Стоимость"
        accent="кальянa"
        className="mb-5 lg:mb-6"
      />

      <div className="mb-4 w-full">
        <Slider title="" cols={{ base: 1, sm: 2, lg: 3 }} className="w-full">
          {hookahPrice.map((src) => (
            <div key={src} className="overflow-hidden rounded-card border border-border-soft">
              <Image src={src} alt="Кальян" width={400} height={400} className="h-auto w-full" />
            </div>
          ))}
        </Slider>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <Card className="flex items-center gap-4 p-5">
          <Gem className="h-8 w-8 shrink-0 text-accent" strokeWidth={1.5} />
          <div>
            <p className="font-display text-sm uppercase tracking-wider text-white">Колба со льдом</p>
            <p className="font-display text-2xl font-bold text-accent">+150.000₫</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-5">
          <Cherry className="h-8 w-8 shrink-0 text-accent" strokeWidth={1.5} />
          <div>
            <p className="font-display text-sm uppercase tracking-wider text-white">Фруктовая чаша</p>
            <p className="font-display text-2xl font-bold text-accent">+200.000₫</p>
          </div>
        </Card>
      </div>
    </Section>
  )
}
