import { HookahHero } from "@/components/sections/hookah/hero"
import { HookahMenuCards } from "@/components/sections/hookah/menu-cards"
import { HookahFeatures } from "@/components/sections/hookah/features"
import { HookahPrices } from "@/components/sections/hookah/prices"
import { HookahDelivery } from "@/components/sections/hookah/delivery"
import { CTABanner } from "@/components/ui/cta-banner"

export const revalidate = 5400

export default function HookahPage() {
  return (
    <>
      <HookahHero />
      <HookahMenuCards />
      <HookahFeatures />
      <HookahPrices />
      <HookahDelivery />
      <CTABanner />
    </>
  )
}
