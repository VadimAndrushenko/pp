import Image from "next/image"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"

const deliveryImages = ["/images/hookah/delivery-1.webp", "/images/hookah/delivery-2.webp"]

export function HookahDelivery({ locale }: { locale?: string }) {
  const c = getContent(locale).hookah.delivery
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.eyebrow}
        title={c.title}
        accent={c.accent}
        description={c.description}
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {deliveryImages.map((src) => (
          <div key={src} className="overflow-hidden rounded-card border border-border-soft">
            <div className="relative w-full">
              <Image src={src} alt={c.imageAlt} width={400} height={400} className="h-auto w-full" />
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
