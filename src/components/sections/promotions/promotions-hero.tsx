import { Gift, Percent, Sparkles } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"
import { getContent } from "@/i18n/content/get-content"

export function PromotionsHero({ locale }: { locale?: string }) {
  const c = getContent(locale).promotions
  return (
    <PageHero
      locale={locale}
      breadcrumb={[{ label: c.breadcrumb }]}
      eyebrow={c.eyebrow}
      title={c.title}
      accent={c.accent}
      description={c.description}
      facts={[
        { icon: <Percent className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.discounts, value: c.facts.discountsValue },
        { icon: <Gift className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.gifts, value: c.facts.giftsValue },
        { icon: <Sparkles className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.bonuses, value: c.facts.bonusesValue },
      ]}
    />
  )
}
