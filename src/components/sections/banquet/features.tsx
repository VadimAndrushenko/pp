import { Mic2, Users, Music2, Utensils } from "lucide-react"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"

type Feature = {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  title: string
  desc: string
}

const featureIcons: Feature["icon"][] = [Users, Mic2, Music2, Utensils]

export function BanquetFeatures({ locale }: { locale?: string }) {
  const c = getContent(locale).banquet
  const features: Feature[] = c.features.map((item, index) => ({ ...item, icon: featureIcons[index] }))
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.featuresEyebrow}
        title={c.featuresTitle}
        accent={c.featuresAccent}
        className="mb-5 lg:mb-6"
      />

      <div
        data-testid="banquet-features-grid"
        className="grid grid-cols-2 gap-3 lg:gap-4"
      >
        {features.map((f) => {
          const Icon = f.icon
          return (
            <FeatureCard
              key={f.title}
              icon={<Icon className="h-5 w-5" strokeWidth={1.75} />}
              title={f.title}
              description={f.desc}
            />
          )
        })}
      </div>
    </Section>
  )
}

export function BanquetOccasions({ locale }: { locale?: string }) {
  const c = getContent(locale).banquet
  const items = c.occasions

  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.occasionsEyebrow}
        title={c.occasionsTitle}
        accent={c.occasionsAccent}
        description={c.occasionsDescription}
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((it, i) => (
          <div
            key={it.title}
            className="group relative flex items-start gap-4 overflow-hidden rounded-card border border-border-soft bg-surface/40 p-5 transition-colors hover:border-accent"
          >
            <span className="font-display text-3xl font-bold leading-none text-accent/70 group-hover:text-accent">
              0{i + 1}
            </span>
            <div>
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                {it.title}
              </h3>
              <p className="mt-1 text-sm text-white/60">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
