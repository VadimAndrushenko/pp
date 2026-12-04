import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { FIND_US_STEPS } from "@/config/find-us"
import { StepCard } from "./step-card"

export function FindUsSteps() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="4 простых шага"
        title="Дорога"
        accent="к нам"
        align="center"
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-1 gap-3 min-[500px]:grid-cols-2 sm:gap-4 md:gap-5">
        {FIND_US_STEPS.map((step) => (
          <StepCard key={step.n} {...step} />
        ))}
      </div>
    </Section>
  )
}
