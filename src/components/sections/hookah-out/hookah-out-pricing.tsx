import { Card } from "@/components/ui/card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { Info, MapPin } from "lucide-react"

const zones = [
  { label: "Центр города", price: "1.490.000₫" },
  { label: "Север острова", price: "1.690.000₫" },
]

export function HookahOutPricing() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="стоимость"
        title="Доставка"
        accent="по зонам"
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {zones.map(({ label, price }) => (
          <Card
            key={label}
            className="group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:p-6"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent-dim to-transparent transition-all duration-500 group-hover:from-accent" />

            <div className="flex items-center justify-center gap-5 py-4 text-center sm:gap-7">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent/10 ring-1 ring-border-soft transition-all duration-500 group-hover:bg-accent/20 group-hover:ring-accent sm:h-20 sm:w-20">
                <MapPin className="h-8 w-8 text-accent sm:h-10 sm:w-10" strokeWidth={1.75} />
              </div>

              <div className="space-y-1.5">
                <p className="font-display text-lg font-semibold uppercase tracking-wider text-white sm:text-2xl">
                  {label}
                </p>
                <p className="font-display text-3xl font-bold text-accent sm:text-4xl">
                  {price}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-5 flex justify-center">
        <p className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-accent/25 bg-accent/[0.08] px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-accent sm:w-auto sm:text-sm">
          <Info className="h-4 w-4 shrink-0" strokeWidth={2} />
          Цены указаны за один кальян на компанию
        </p>
      </div>
    </Section>
  )
}
