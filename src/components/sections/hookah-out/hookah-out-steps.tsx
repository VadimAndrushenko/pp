import { ArrowRight } from "lucide-react"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

const steps = [
  "Напишите нам в Telegram или WhatsApp",
  "Выберите вкус и крепость кальяна",
  "Сообщите адрес и удобное время",
  "Мы привезём и всё подготовим для вас",
  "Наслаждайтесь отдыхом!",
]

export function HookahOutSteps() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="всё просто"
        title="Как"
        accent="заказать"
        className="mb-5 lg:mb-6"
      />

      <div className="flex flex-wrap items-start justify-center gap-x-4 gap-y-8 xl:flex-nowrap xl:justify-between">
        {steps.map((label, i) => (
          <div key={label} className="flex items-start">
            <div className="flex w-36 flex-col items-center gap-3 text-center sm:w-44">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent font-display text-2xl font-bold text-black sm:h-16 sm:w-16">
                {i + 1}
              </span>
              <p className="text-sm font-medium leading-snug text-white/70">
                {label}
              </p>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight className="mt-6 hidden h-6 w-6 shrink-0 text-accent-dim xl:block" />
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}
