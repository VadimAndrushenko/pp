import { Clock, Wallet } from "lucide-react"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

export function InfoCards() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="условия"
        title="Доставка"
        accent="без сюрпризов"
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <FeatureCard
          icon={<Clock className="h-5 w-5" strokeWidth={1.75} />}
          title="Время доставки"
          description="Центр — 45–60 мин. Север и юг острова — 90–120 мин."
        />
        <FeatureCard
          icon={<Wallet className="h-5 w-5" strokeWidth={1.75} />}
          title="Бесплатная доставка"
          description="Бесплатно от 1.000.000₫. Минимальный заказ — 100.000₫."
        />
      </div>
    </Section>
  )
}
