import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { FIND_US_STEP_IMAGES } from "@/config/find-us"
import { getContent } from "@/i18n/content/get-content"
import { StepCard } from "./step-card"

export function FindUsSteps({ locale }: { locale?: string }) {
  const c = getContent(locale).findUs
  const steps = c.steps.map((step, index) => ({
    ...step,
    n: index + 1,
    img: FIND_US_STEP_IMAGES[index],
  }))

  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.stepsEyebrow}
        title={c.stepsTitle}
        accent={c.stepsAccent}
        align="center"
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-1 gap-3 min-[500px]:grid-cols-2 sm:gap-4 md:gap-5">
        {steps.map((step) => (
          <StepCard key={step.n} {...step} />
        ))}
      </div>
    </Section>
  )
}
