import { Clock, Wallet } from "lucide-react"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"

export function InfoCards({ locale }: { locale?: string }) {
  const c = getContent(locale).delivery
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.infoEyebrow}
        title={c.infoTitle}
        accent={c.infoAccent}
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <FeatureCard
          icon={<Clock className="h-5 w-5" strokeWidth={1.75} />}
          title={c.infoCards[0].title}
          description={c.infoCards[0].description}
        />
        <FeatureCard
          icon={<Wallet className="h-5 w-5" strokeWidth={1.75} />}
          title={c.infoCards[1].title}
          description={c.infoCards[1].description}
        />
      </div>
    </Section>
  )
}
