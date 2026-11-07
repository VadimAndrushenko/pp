import { BedDouble, Wifi, Coffee } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"

export function HotelHero() {
  return (
    <PageHero
      breadcrumb={[{ label: "Отель" }]}
      eyebrow="комфорт рядом с рестораном"
      title="Отель"
      accent="на Фукуоке"
      description="Уютные номера в нескольких шагах от ресторана. Идеальное место, чтобы отдохнуть после насыщенного дня на острове."
      facts={[
        { icon: <BedDouble className="h-4 w-4" strokeWidth={1.75} />, label: "Номера", value: "Уютные" },
        { icon: <Wifi className="h-4 w-4" strokeWidth={1.75} />, label: "Связь", value: "Wi-Fi" },
        { icon: <Coffee className="h-4 w-4" strokeWidth={1.75} />, label: "Утро", value: "Завтрак" },
      ]}
    />
  )
}
