import { HookahOutHero } from "@/components/sections/hookah-out/hookah-out-hero"
import { HookahOutPricing } from "@/components/sections/hookah-out/hookah-out-pricing"
import { HookahOutIncluded } from "@/components/sections/hookah-out/hookah-out-included"
import { HookahOutSteps } from "@/components/sections/hookah-out/hookah-out-steps"
import { OrderButton } from "@/components/ui/order-button"
import { Section } from "@/components/ui/section"
import { ArrowRight } from "lucide-react"

export const revalidate = 5400

export default function HookahOutPage() {
  return (
    <>
      <HookahOutHero />
      <HookahOutPricing />
      <HookahOutIncluded />
      <HookahOutSteps />
      <Section className="pt-0">
        <div className="flex justify-center">
          <OrderButton
            variant="solid"
            size="lg"
            dialogTitle="Заказать выездной кальян"
            dialogDescription="Напишите в удобный мессенджер: выберем вкус, крепость и договоримся об адресе и времени."
            className="group relative w-full overflow-hidden px-8 py-5 text-base font-extrabold sm:w-auto sm:min-w-[19rem] sm:px-10 sm:text-lg"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative">Заказать выездной кальян</span>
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
