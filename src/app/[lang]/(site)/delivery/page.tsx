import { DeliveryHero } from "@/components/sections/delivery/delivery-hero"
import { InfoCards } from "@/components/sections/delivery/info-cards"
import { ServicesSection } from "@/components/sections/delivery/services-section"
import { DeliveryZones } from "@/components/sections/delivery/zones-section"
import { getLocale } from "@/i18n/config"

export default async function DeliveryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = getLocale(lang)
  return (
    <>
      <DeliveryHero locale={locale} />
      <ServicesSection />
      <InfoCards locale={locale} />
      <DeliveryZones locale={locale} />
    </>
  )
}
