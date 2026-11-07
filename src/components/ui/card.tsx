import { cn } from "@/components/lib/utils"

interface CardProps {
  children: React.ReactNode
  variant?: "glass" | "outline" | "solid" | "accent" | "ghost"
  className?: string
  as?: "div" | "a" | "button"
  href?: string
  onClick?: () => void
  style?: React.CSSProperties
}

export function Card({ children, variant = "glass", className, as: Tag = "div", href, onClick, style }: CardProps) {
  const variants = {
    glass:
      "border border-border-soft bg-surface/60 backdrop-blur-sm",
    outline:
      "border border-border-soft bg-transparent",
    solid:
      "bg-surface border border-border-soft",
    accent:
      "border border-accent/40 bg-accent/[0.06]",
    ghost:
      "bg-transparent border-none",
  }

  const classes = cn(
    "rounded-card p-4 transition-all duration-300 relative",
    variants[variant],
    Tag === "a" &&
      "block hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_0_24px_-8px_var(--color-accent-dim)] cursor-pointer active:scale-[0.99]",
    Tag === "button" &&
      "hover:border-accent hover:shadow-[0_0_18px_-8px_var(--color-accent-dim)] cursor-pointer active:scale-[0.99]",
    className,
  )

  if (Tag === "a") {
    return (
      <a
        href={href}
        className={classes}
        style={style}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <Tag className={classes} onClick={onClick} style={style}>
      {children}
    </Tag>
  )
}
