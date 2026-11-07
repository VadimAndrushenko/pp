import { Truck, Clock, Flame, Leaf } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"

export function HookahOutHero() {
  return (
    <PageHero
      breadcrumb={[{ label: "Кальяны", href: "/hookah" }, { label: "Выездной кальян" }]}
      eyebrow="привезём и всё подготовим"
      title="Выездной"
      accent="кальян"
      description="Привезём полностью готовый кальян в отель, на виллу или в апартаменты. Всё для вашего комфорта и отдыха!"
      facts={[
        { icon: <Flame className="h-4 w-4" strokeWidth={1.75} />, label: "Табак", value: "Must Have, Darkside" },
        { icon: <Leaf className="h-4 w-4" strokeWidth={1.75} />, label: "Вкусы", value: "40+" },
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: "Готовность", value: "5–7 мин" },
        { icon: <Truck className="h-4 w-4" strokeWidth={1.75} />, label: "Доставка", value: "45–60 мин" },
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: "Работаем", value: "24/7" },
      ]}
      media={{
        src: "/images/hookah/delivery-cover.webp",
        alt: "Выездной кальян",
        priority: true,
      }}
    />
  )
}
