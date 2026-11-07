import { CalendarHeart, Mic2, Users } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"

export function BanquetHero() {
  return (
    <PageHero
      breadcrumb={[{ label: "Аренда и выступления" }]}
      eyebrow="аренда · выступления · мероприятия"
      title="Ваш вечер —"
      accent="на нашей сцене"
      description="Зал, сцена, свет, звук и банкетное меню — всё под ключ. Вам остаётся только начать вечер."
      facts={[
        { icon: <Users className="h-4 w-4" strokeWidth={1.75} />, label: "Зал", value: "До 50 гостей" },
        { icon: <Mic2 className="h-4 w-4" strokeWidth={1.75} />, label: "Сцена", value: "Свет и звук" },
        { icon: <CalendarHeart className="h-4 w-4" strokeWidth={1.75} />, label: "Форматы", value: "Любые события" },
      ]}

    />
  )
}
