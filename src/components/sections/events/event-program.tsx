import { AppIcon } from "@/components/ui/app-icon"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

interface EventProgramProps {
  heading: string
  features: Array<{ icon: string; title: string; desc: string }>
}

export function EventProgram({ heading, features }: EventProgramProps) {
  return (
    <Section className="pt-0">
      <SectionHeading title={heading} className="mb-5 lg:mb-6" />

      <div className="relative isolate overflow-hidden rounded-card border border-white/10 bg-[#080808] p-3.5 sm:p-5">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:38px_38px]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        />

        <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {features.map((feature, index) => {
            const isLastOdd =
              features.length % 2 === 1 && index === features.length - 1

            return (
              <div
                key={feature.title}
                className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] via-white/[0.025] to-transparent p-4 transition-colors duration-300 hover:border-accent/40 sm:col-span-1 sm:p-5 lg:p-6 ${
                  isLastOdd ? "col-span-2" : ""
                }`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-2.5 top-2 font-display text-4xl font-extrabold leading-none text-white/[0.045] lg:right-3 lg:top-3 lg:text-5xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent sm:h-10 sm:w-10 lg:h-12 lg:w-12">
                  <AppIcon
                    name={feature.icon}
                    className="h-5 w-5"
                    strokeWidth={1.75}
                  />
                </span>

                <h3 className="mt-4 font-display text-sm font-bold uppercase leading-snug text-white sm:text-base lg:text-lg">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-white/50 sm:text-[13px] lg:text-sm">
                  {feature.desc}
                </p>

                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-3 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
