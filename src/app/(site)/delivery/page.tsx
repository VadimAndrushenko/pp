import { DeliveryHero } from "@/components/sections/delivery/delivery-hero"
import { InfoCards } from "@/components/sections/delivery/info-cards"
import { ServicesSection } from "@/components/sections/delivery/services-section"
import { DeliveryZones } from "@/components/sections/delivery/zones-section"

export const revalidate = 5400

export default function DeliveryPage() {
  return (
    <>
      <DeliveryHero />
      <ServicesSection />
      <InfoCards />
      <DeliveryZones />
    </>
  )
}
