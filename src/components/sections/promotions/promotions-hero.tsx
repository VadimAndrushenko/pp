import { Gift, Percent, Sparkles } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"

export function PromotionsHero() {
  return (
    <PageHero
      breadcrumb={[{ label: "Акции и бонусы" }]}
      eyebrow="приятные поводы вернуться"
      title="Акции"
      accent="и бонусы"
      description="Спецпредложения, счастливые часы и бонусная программа для наших гостей. Следите за обновлениями — мы часто придумываем что-то вкусное."
      facts={[
        { icon: <Percent className="h-4 w-4" strokeWidth={1.75} />, label: "Скидки", value: "До 50%" },
        { icon: <Gift className="h-4 w-4" strokeWidth={1.75} />, label: "Подарки", value: "Гостям" },
        { icon: <Sparkles className="h-4 w-4" strokeWidth={1.75} />, label: "Бонусы", value: "Постоянным" },
      ]}
    />
  )
}
