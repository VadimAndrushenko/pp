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
import { getContent } from "@/i18n/content/get-content"

const icons = [HookahIcon, TobaccoJarIcon, CoalCubesIcon, DeliveryTruckIcon, ToolsIcon, ChatPersonIcon]

export function HookahOutIncluded({ locale }: { locale?: string }) {
  const c = getContent(locale).hookahOut.included
  const items = c.items.map((label, index) => ({ icon: icons[index], label }))
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.eyebrow}
        title={c.title}
        accent={c.accent}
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
