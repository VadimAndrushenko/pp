import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { Gem, Leaf, Snowflake, Clock, RefreshCw, ShieldCheck, type LucideIcon } from "lucide-react"

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

const features: Feature[] = [
  { icon: Gem, title: "Премиальный табак", description: "Must Have, Darkside, Black Burn и другие" },
  { icon: Leaf, title: "Более 40 вкусов", description: "Классика и авторские миксы" },
  { icon: Snowflake, title: "Колба со льдом", description: "Прохладный дым и мягкая тяга" },
  { icon: Clock, title: "Готовность 5–7 минут", description: "Быстро и без долгого ожидания" },
  { icon: RefreshCw, title: "Замена в первые 3 минуты", description: "Если вкус не подошёл — бесплатно" },
  { icon: ShieldCheck, title: "Чистота и гигиена", description: "Одноразовые мундштуки, чистые принадлежности" },
]

export function HookahFeatures() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="наши принципы"
        title="Почему у нас"
        accent="лучшие кальяны"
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
