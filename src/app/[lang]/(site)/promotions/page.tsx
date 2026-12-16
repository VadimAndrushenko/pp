import { Sparkles } from "lucide-react"
import { PromotionsHero } from "@/components/sections/promotions/promotions-hero"
import { PromotionsGrid } from "@/components/sections/promotions/promotions-grid"
import { CtaPanel } from "@/components/ui/cta-panel"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"

export default async function PromotionsPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = getLocale(lang)
  const c = getContent(locale).promotions

  return (
    <>
      <PromotionsHero locale={locale} />
      <PromotionsGrid content={c} />
      <CtaPanel
        icon={<Sparkles className="h-6 w-6" strokeWidth={1.75} />}
        eyebrow={c.ctaEyebrow}
        title={c.ctaTitle}
        description={c.ctaDescription}
        primary={{ href: withLocale("/booking", locale), label: c.ctaPrimary }}
        secondary={{ href: withLocale("/events", locale), label: c.ctaSecondary }}
      />
    </>
  )
}
