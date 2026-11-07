import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/components/lib/utils"

interface CtaLink {
  href: string
  label: string
}

interface CtaPanelProps {
  icon?: ReactNode
  eyebrow?: string
  title: string
  description?: string
  primary?: CtaLink
  secondary?: CtaLink
  className?: string
}

export function CtaPanel({
  icon,
  eyebrow,
  title,
  description,
  primary,
  secondary,
  className,
}: CtaPanelProps) {
  return (
    <section className="section-py">
      <div className={cn("accent-panel p-8 text-center md:p-10", className)}>
        <div className="pointer-events-none absolute inset-0 rounded-card shadow-[inset_0_0_60px_color-mix(in_srgb,var(--color-accent)_12%,transparent)]" />

        <div className="relative flex flex-col items-center">
          {icon && (
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/40">
              {icon}
            </span>
          )}

          {eyebrow && <p className="eyebrow mt-4">{eyebrow}</p>}

          <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-white md:text-3xl">
            {title}
          </h2>

          {description && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
              {description}
            </p>
          )}

          {(primary || secondary) && (
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {primary && (
                <Button variant="solid" size="lg" as="a" href={primary.href}>
                  {primary.label}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
              {secondary && (
                <Button variant="outline" size="lg" as="a" href={secondary.href}>
                  {secondary.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
