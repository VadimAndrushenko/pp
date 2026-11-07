import type { ReactNode } from "react"
import { cn } from "@/components/lib/utils"

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  accent?: ReactNode
  description?: ReactNode
  action?: ReactNode
  align?: "left" | "center"
  id?: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  action,
  align = "left",
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === "center"

  return (
    <div
      className={cn(
        "mb-6 flex gap-3 lg:mb-8",
        centered
          ? "flex-col items-center text-center"
          : action
            ? "flex-row items-end justify-between"
            : "flex-col",
        className,
      )}
    >
      <div className={cn("min-w-0", centered && "max-w-3xl")}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 id={id} className="section-title text-white">
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-accent">{accent}</span>
            </>
          )}
        </h2>
        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
