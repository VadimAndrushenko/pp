import { Clock, Wallet } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"
import { getContent } from "@/i18n/content/get-content"

export function DeliveryHero({ locale }: { locale?: string }) {
  const c = getContent(locale).delivery
  return (
    <PageHero
      locale={locale}
      breadcrumb={[{ label: c.breadcrumb }]}
      eyebrow={c.eyebrow}
      title={c.title}
      accent={c.accent}
      description={c.description}
      facts={[
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.center, value: c.facts.centerValue },
        { icon: <Wallet className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.free, value: c.facts.freeValue },
      ]}
      media={{
        src: "/images/delivery/delivery-hero.webp",
        alt: c.imageAlt,
        priority: true,
      }}
    />
  )
}
