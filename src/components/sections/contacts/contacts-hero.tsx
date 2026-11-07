import { Clock, MapPin, Phone } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"
import { getSiteSettings } from "@/lib/data/settings"

export async function ContactsHero() {
  const { links, workingHours } = await getSiteSettings()

  return (
    <PageHero
      breadcrumb={[{ label: "Контакты" }]}
      eyebrow="на связи 24/7"
      title="Контакты"
      accent="POIDEM POZHREM"
      description="Позвоните, напишите в мессенджер или просто приходите в гости. Мы работаем круглосуточно и всегда рады помочь."
      facts={[
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: "Работаем", value: workingHours.daily.hours },
        { icon: <MapPin className="h-4 w-4" strokeWidth={1.75} />, label: "Адрес", value: "Holiday Center, 2 этаж" },
        { icon: <Phone className="h-4 w-4" strokeWidth={1.75} />, label: "Телефон", value: links.phone },
      ]}
      media={{
        src: "/images/contacts/facade.webp",
        alt: "Ресторан POIDEM POZHREM в Holiday Center",
        priority: true,
      }}
    />
  )
}
