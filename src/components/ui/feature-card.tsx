import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "@/components/lib/utils"

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description?: string
  href?: string
  badge?: ReactNode
  className?: string
}

export function FeatureCard({
  icon,
  title,
  description,
  href,
  badge,
  className,
}: FeatureCardProps) {
  const content = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-card"
      >
        <span className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-[transform,translate,opacity] duration-700 ease-out group-hover:translate-x-[420%] group-hover:opacity-100" />
        <span
          className="absolute -right-10 -top-10 h-32 w-32 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 12%, transparent) 0%, transparent 70%)",
          }}
        />
        <span className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </span>

      <div className="relative flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-500 ease-out group-hover:rotate-3 group-hover:scale-110 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-black group-hover:shadow-[0_6px_18px_-10px_var(--color-accent-dim)]">
          <span className="transition-transform duration-500 group-hover:scale-110">{icon}</span>
        </span>
        {badge && <div className="relative shrink-0">{badge}</div>}
      </div>

      <div className="relative flex flex-col gap-2">
        <h3 className="font-display text-lg font-bold uppercase leading-tight tracking-wide text-white transition-colors duration-300 group-hover:text-accent md:text-xl">
          {title}
        </h3>

        {description && (
          <p className="text-sm leading-relaxed text-white/60 transition-colors duration-300 group-hover:text-white/75">
            {description}
          </p>
        )}
      </div>
    </>
  )

  const classes = cn(
    "group relative isolate flex h-full flex-col gap-4 rounded-card border border-accent/45 bg-gradient-to-br from-accent/[0.1] via-white/[0.035] to-transparent p-5 shadow-[0_14px_40px_-28px_var(--color-accent-dim)] transition-[transform,translate,box-shadow,border-color,background-color] duration-500 ease-out hover:-translate-y-2 hover:border-accent hover:from-accent/[0.16] hover:shadow-[0_22px_58px_-32px_var(--color-accent)]",
    href &&
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
    className,
  )

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    )
  }

  return <div className={classes}>{content}</div>
}
