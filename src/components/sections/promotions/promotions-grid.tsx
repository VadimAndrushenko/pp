import { Gift, Percent, Star, Cake, Coffee, Beer } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

const promotions = [
  { icon: Gift, title: "День рождения", description: "Празднуйте у нас и получайте подарки от ресторана.", badge: "Активно" },
  { icon: Percent, title: "Счастливые часы", description: "Скидки на напитки с 17:00 до 19:00 каждый день.", badge: "Ежедневно" },
  { icon: Star, title: "Бонусная программа", description: "Копите бонусы и оплачивайте до 50% заказа.", badge: "Постоянно" },
  { icon: Coffee, title: "Бизнес-завтрак", description: "Скидка 20% на завтраки в будние дни.", badge: "Активно" },
  { icon: Beer, title: "Пивной сет", description: "Сет закусок к пиву со скидкой 15%.", badge: "Активно" },
  { icon: Cake, title: "Караоке-батл", description: "Победитель получает десерт в подарок.", badge: "Пятница" },
]

export function PromotionsGrid() {
  return (
    <Section>
      <SectionHeading
        eyebrow="выбирайте своё"
        title="Выгодные"
        accent="предложения"
        description="Акции действуют в ресторане. Уточнить условия можно у нашего персонала или в мессенджерах."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
        {promotions.map(({ icon: Icon, title, description, badge }) => (
          <FeatureCard
            key={title}
            icon={<Icon className="h-5 w-5" strokeWidth={1.75} />}
            title={title}
            description={description}
            badge={<Badge variant="accent">{badge}</Badge>}
          />
        ))}
      </div>
    </Section>
  )
}
