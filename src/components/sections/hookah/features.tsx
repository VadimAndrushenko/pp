import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"
import { Gem, Leaf, Snowflake, Clock, RefreshCw, ShieldCheck, type LucideIcon } from "lucide-react"

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

const featureIcons: LucideIcon[] = [Gem, Leaf, Snowflake, Clock, RefreshCw, ShieldCheck]

export function HookahFeatures({ locale }: { locale?: string }) {
  const c = getContent(locale).hookah.features
  const features: Feature[] = c.items.map((item, index) => ({ ...item, icon: featureIcons[index] }))
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.eyebrow}
        title={c.title}
        accent={c.accent}
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            icon={<feature.icon className="h-5 w-5" strokeWidth={1.75} />}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </Section>
  )
}
