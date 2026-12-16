import { Truck, Clock, Flame, Leaf } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"
import { getContent } from "@/i18n/content/get-content"
import { withLocale } from "@/lib/locale"

export function HookahOutHero({ locale }: { locale?: string }) {
  const c = getContent(locale).hookahOut
  return (
    <PageHero
      locale={locale}
      breadcrumb={[{ label: c.breadcrumbParent, href: withLocale("/hookah", locale) }, { label: c.breadcrumb }]}
      eyebrow={c.eyebrow}
      title={c.title}
      accent={c.accent}
      description={c.description}
      facts={[
        { icon: <Flame className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.tobacco, value: c.facts.tobaccoValue },
        { icon: <Leaf className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.flavors, value: c.facts.flavorsValue },
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.readiness, value: c.facts.readinessValue },
        { icon: <Truck className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.delivery, value: c.facts.deliveryValue },
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.hours, value: c.facts.hoursValue },
      ]}
      media={{
        src: "/images/hookah/delivery-cover.webp",
        alt: c.imageAlt,
        priority: true,
      }}
    />
  )
}
