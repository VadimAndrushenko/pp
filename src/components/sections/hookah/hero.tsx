import { Flame, Leaf, Clock, Wallet } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"

export function HookahHero() {
  return (
    <PageHero
      breadcrumb={[{ label: "Кальяны" }]}
      eyebrow="более 40 вкусов"
      title="Кальяны"
      accent="в ресторане и с выездом"
      description="Премиальные кальяны, авторские миксы и колба со льдом. Готовим за 5–7 минут — в зале, на террасе или у вас дома."
      facts={[
        { icon: <Flame className="h-4 w-4" strokeWidth={1.75} />, label: "Табак", value: "Must Have, Darkside" },
        { icon: <Leaf className="h-4 w-4" strokeWidth={1.75} />, label: "Вкусы", value: "40+" },
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: "Готовность", value: "5–7 мин" },
        { icon: <Wallet className="h-4 w-4" strokeWidth={1.75} />, label: "Цена", value: "349–509k₫" },
      ]}
      media={{
        src: "/images/hookah/shisha.webp",
        alt: "Кальян",
        priority: true,
      }}
    />
  )
}
