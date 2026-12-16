import { BedDouble, Wifi, Coffee } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"
import { getContent } from "@/i18n/content/get-content"

export function HotelHero({ locale }: { locale?: string }) {
  const c = getContent(locale).hotel
  return (
    <PageHero
      locale={locale}
      breadcrumb={[{ label: c.breadcrumb }]}
      eyebrow={c.eyebrow}
      title={c.title}
      accent={c.accent}
      description={c.description}
      facts={[
        { icon: <BedDouble className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.rooms, value: c.facts.roomsValue },
        { icon: <Wifi className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.connection, value: c.facts.connectionValue },
        { icon: <Coffee className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.morning, value: c.facts.morningValue },
      ]}
    />
  )
}
