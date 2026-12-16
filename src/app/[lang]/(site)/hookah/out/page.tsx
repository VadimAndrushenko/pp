import { HookahOutHero } from "@/components/sections/hookah-out/hookah-out-hero"
import { HookahOutPricing } from "@/components/sections/hookah-out/hookah-out-pricing"
import { HookahOutIncluded } from "@/components/sections/hookah-out/hookah-out-included"
import { HookahOutSteps } from "@/components/sections/hookah-out/hookah-out-steps"
import { OrderButton } from "@/components/ui/order-button"
import { Section } from "@/components/ui/section"
import { ArrowRight } from "lucide-react"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"

export default async function HookahOutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = getLocale(lang)
  const content = getContent(locale).hookahOut
  return (
    <>
      <HookahOutHero locale={locale} />
      <HookahOutPricing locale={locale} />
      <HookahOutIncluded locale={locale} />
      <HookahOutSteps locale={locale} />
      <Section className="pt-0">
        <div className="flex justify-center">
          <OrderButton
            variant="solid"
            size="lg"
            dialogTitle={content.orderTitle}
            dialogDescription={content.orderDescription}
            className="group relative w-full overflow-hidden px-8 py-5 text-base font-extrabold sm:w-auto sm:min-w-[19rem] sm:px-10 sm:text-lg"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative">{content.orderButton}</span>
            <ArrowRight
              className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </OrderButton>
        </div>
      </Section>
    </>
  )
}
