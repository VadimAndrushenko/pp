import { BedDouble } from "lucide-react"
import { CtaPanel } from "@/components/ui/cta-panel"

export function HotelCta() {
  return (
    <CtaPanel
      icon={<BedDouble className="h-6 w-6" strokeWidth={1.75} />}
      eyebrow="остались вопросы?"
      title="Забронировать номер"
      description="Напишите или позвоните нам — подскажем свободные даты и поможем с выбором номера."
      primary={{ href: "/contacts", label: "Связаться с нами" }}
      secondary={{ href: "/booking", label: "Забронировать стол" }}
    />
  )
}
