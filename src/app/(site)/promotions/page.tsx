import { Sparkles } from "lucide-react"
import { PromotionsHero } from "@/components/sections/promotions/promotions-hero"
import { PromotionsGrid } from "@/components/sections/promotions/promotions-grid"
import { CtaPanel } from "@/components/ui/cta-panel"

export const revalidate = 5400

export default function PromotionsPage() {
  return (
    <>
      <PromotionsHero />
      <PromotionsGrid />
      <CtaPanel
        icon={<Sparkles className="h-6 w-6" strokeWidth={1.75} />}
        eyebrow="не хотите ждать?"
        title="Забронируйте стол заранее"
        description="Выберите удобное время — мы подготовим стол и подскажем, какие акции действуют в этот день."
        primary={{ href: "/booking", label: "Забронировать" }}
        secondary={{ href: "/events", label: "Смотреть афишу" }}
      />
    </>
  )
}
