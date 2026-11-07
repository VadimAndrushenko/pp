import { cn } from "@/components/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "accent" | "success" | "free" | "paid" | "muted"
  className?: string
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "border-border-soft bg-surface/70 text-white/70",
    accent: "border-accent bg-accent text-black",
    success: "border-success/50 bg-success/15 text-success",
    free: "border-emerald-400/50 bg-emerald-500/15 text-emerald-300",
    paid: "border-white/25 bg-white/10 text-white",
    muted: "border-white/10 bg-black/40 text-white/50",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-widest backdrop-blur-sm",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
