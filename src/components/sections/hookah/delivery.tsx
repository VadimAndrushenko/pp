import Image from "next/image"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

const deliveryImages = ["/images/hookah/delivery-1.webp", "/images/hookah/delivery-2.webp"]

export function HookahDelivery() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="выездной кальян"
        title="На дом или"
        accent="мероприятие"
        description="Привезём, соберём и запустим кальян на месте. Работаем по всему острову."
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {deliveryImages.map((src) => (
          <div key={src} className="overflow-hidden rounded-card border border-border-soft">
            <div className="relative w-full">
              <Image src={src} alt="Выездной кальян" width={400} height={400} className="h-auto w-full" />
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
