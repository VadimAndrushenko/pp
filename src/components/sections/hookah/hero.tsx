import { Flame, Leaf, Clock, Wallet } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"
import { getContent } from "@/i18n/content/get-content"

export function HookahHero({ locale }: { locale?: string }) {
  const c = getContent(locale).hookah
  return (
    <PageHero
      locale={locale}
      breadcrumb={[{ label: c.breadcrumb }]}
      eyebrow={c.eyebrow}
      title={c.title}
      accent={c.accent}
      description={c.description}
      facts={[
        { icon: <Flame className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.tobacco, value: c.facts.tobaccoValue },
        { icon: <Leaf className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.flavors, value: c.facts.flavorsValue },
        { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.readiness, value: c.facts.readinessValue },
        { icon: <Wallet className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.price, value: c.facts.priceValue },
      ]}
      media={{
        src: "/images/hookah/shisha.webp",
        alt: c.title,
        priority: true,
      }}
    />
  )
}
