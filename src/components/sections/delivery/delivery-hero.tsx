import { Clock, Wallet } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"

export function DeliveryHero() {
  return (
    <PageHero
      breadcrumb={[{ label: "Доставка" }]}
      eyebrow="еда · напитки · кальяны"
      title="Доставка"
      accent="по всему острову"
      description="Привезём быстро, вкусно и с отличным настроением. Работаем по центру и в отдалённых районах Фукуока."
      facts={[
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: "Центр", value: "45–60 мин" },
        { icon: <Wallet className="h-4 w-4" strokeWidth={1.75} />, label: "Бесплатно", value: "От 1.000.000₫" },
      ]}
      media={{
        src: "/images/delivery/delivery-hero.webp",
        alt: "Доставка еды и кальянов",
        priority: true,
      }}
    />
  )
}
