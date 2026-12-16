import { Clock, MapPin, Phone } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"
import { getSiteSettings } from "@/lib/data/settings"
import { getContent } from "@/i18n/content/get-content"

export async function ContactsHero({ locale }: { locale?: string }) {
  const c = getContent(locale).contacts
  const { links, workingHours } = await getSiteSettings(locale)

  return (
    <PageHero
      locale={locale}
      breadcrumb={[{ label: c.breadcrumb }]}
      eyebrow={c.eyebrow}
      title={c.title}
      accent={c.accent}
      description={c.description}
      facts={[
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.hours, value: workingHours.daily.hours },
        { icon: <MapPin className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.address, value: c.facts.addressValue },
        { icon: <Phone className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.phone, value: links.phone },
      ]}
      media={{
        src: "/images/contacts/facade.webp",
        alt: c.imageAlt,
        priority: true,
      }}
    />
  )
}
