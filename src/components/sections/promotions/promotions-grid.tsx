import { Gift, Percent, Star, Cake, Coffee, Beer } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import type { ContentDictionary } from "@/i18n/content/get-content"

const icons = [Gift, Percent, Star, Coffee, Beer, Cake]

export function PromotionsGrid({ content }: { content: ContentDictionary["promotions"] }) {
  const c = content
  return (
    <Section>
      <SectionHeading
        eyebrow={c.gridEyebrow}
        title={c.gridTitle}
        accent={c.gridAccent}
        description={c.gridDescription}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
        {c.items.map(({ title, description, badge }, index) => {
          const Icon = icons[index] ?? Gift
          return (
            <FeatureCard
              key={title}
              icon={<Icon className="h-5 w-5" strokeWidth={1.75} />}
              title={title}
              description={description}
              badge={<Badge variant="accent">{badge}</Badge>}
            />
          )
        })}
      </div>
    </Section>
  )
}
