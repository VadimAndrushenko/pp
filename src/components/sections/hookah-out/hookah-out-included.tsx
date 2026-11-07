import {
  HookahIcon,
  TobaccoJarIcon,
  CoalCubesIcon,
  DeliveryTruckIcon,
  ToolsIcon,
  ChatPersonIcon,
} from "@/components/sections/hookah-out/icons"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

const items = [
  { icon: HookahIcon, label: "Кальян" },
  { icon: TobaccoJarIcon, label: "Премиальный табак" },
  { icon: CoalCubesIcon, label: "Уголь и розжиг" },
  { icon: DeliveryTruckIcon, label: "Доставка" },
  { icon: ToolsIcon, label: "Установка и сборка" },
  { icon: ChatPersonIcon, label: "Инструктаж и советы" },
]

export function HookahOutIncluded() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="полный комплект"
        title="Что входит"
        accent="в услугу"
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {items.map(({ icon: Icon, label }) => (
          <FeatureCard
            key={label}
            icon={<Icon className="h-7 w-7" strokeWidth={1.6} />}
            title={label}
          />
        ))}
      </div>
    </Section>
  )
}
