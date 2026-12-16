import { HookahHero } from "@/components/sections/hookah/hero"
import { HookahMenuCards } from "@/components/sections/hookah/menu-cards"
import { HookahFeatures } from "@/components/sections/hookah/features"
import { HookahPrices } from "@/components/sections/hookah/prices"
import { HookahDelivery } from "@/components/sections/hookah/delivery"
import { CTABanner } from "@/components/ui/cta-banner"
import { getLocale } from "@/i18n/config"

export default async function HookahPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = getLocale(lang)
  return (
    <>
      <HookahHero locale={locale} />
      <HookahMenuCards locale={locale} />
      <HookahFeatures locale={locale} />
      <HookahPrices locale={locale} />
      <HookahDelivery locale={locale} />
      <CTABanner locale={locale} />
    </>
  )
}
