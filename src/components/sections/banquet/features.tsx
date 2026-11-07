import { Mic2, Users, Music2, Utensils } from "lucide-react"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

type Feature = {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  title: string
  desc: string
}

const features: Feature[] = [
  {
    icon: Users,
    title: "До 50 гостей",
    desc: "Уютный зал, полностью ваш на весь вечер",
  },
  {
    icon: Mic2,
    title: "Сцена и звук",
    desc: "Профессиональный свет, микрофоны, DJ-пульт",
  },
  {
    icon: Music2,
    title: "Живая музыка",
    desc: "Артисты, ведущий, караоке — по вашему сценарию",
  },
  {
    icon: Utensils,
    title: "Меню под вас",
    desc: "Банкетное меню, фуршет, кальяны, бар",
  },
]

export function BanquetFeatures() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="что внутри"
        title="Всё для крутого"
        accent="вечера"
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

export function BanquetOccasions() {
  const items = [
    { title: "Банкет / День рождения", desc: "Индивидуальное меню, украшение зала, торт." },
    { title: "Корпоратив", desc: "Тимбилдинг, ведущий, фото, живая музыка." },
    { title: "Выступление артиста", desc: "Сцена, свет, звук, аудитория — арендуем под концерт или шоу." },
    { title: "Тематический вечер", desc: "Караоке-баттл, стендап, поэтический вечер, презентация." },
  ]

  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="форматы"
        title="Для любого"
        accent="повода"
        description="Арендуйте зал целиком, выступайте на нашей сцене или соберите у нас день рождения, корпоратив, тематический вечер — сценарий и меню соберём вместе."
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
