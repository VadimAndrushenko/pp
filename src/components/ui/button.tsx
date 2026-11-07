"use client"

import { forwardRef, useState } from "react"
import { cn } from "@/components/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "solid" | "ghost"
  size?: "sm" | "md" | "lg" | "xl" | "full"
  as?: "button" | "a"
  href?: string
}

const glowStyle = {
  outline: {
    default: "0 0 0px color-mix(in srgb, var(--color-accent) 0%, transparent)",
    hover: "0 0 15px color-mix(in srgb, var(--color-accent) 30%, transparent)",
  },
  solid: {
    default: "0 0 10px color-mix(in srgb, var(--color-accent) 20%, transparent)",
    hover: "0 0 25px color-mix(in srgb, var(--color-accent) 50%, transparent)",
  },
  ghost: {
    default: "0 0 0px color-mix(in srgb, var(--color-accent) 0%, transparent)",
    hover: "0 0 0px color-mix(in srgb, var(--color-accent) 0%, transparent)",
  },
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "outline", size = "md", children, as = "button", href, ...props }, ref) => {
    const [isHovered, setIsHovered] = useState(false)

    const base =
      "inline-flex items-center justify-center gap-2 rounded-full font-display font-bold uppercase tracking-wider select-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"

    const variants = {
      outline:
        "border border-border-soft text-white bg-transparent hover:bg-accent hover:border-accent hover:text-black",
      solid:
        "bg-accent text-black border border-accent hover:bg-accent-hover hover:text-black",
      ghost:
        "text-white/70 hover:text-accent",
    }

    const sizes = {
      sm: "text-xs py-2 px-4",
      md: "text-sm py-3 px-6",
      lg: "text-base py-4 px-8",
      xl: "text-base md:text-lg py-5 px-10",
      full: "text-sm py-4 px-6 w-full",
    }

    const classes = cn(base, variants[variant], sizes[variant === "ghost" ? "sm" : size], className)

    const style = {
      boxShadow: isHovered ? glowStyle[variant].hover : glowStyle[variant].default,
      transform: isHovered ? "scale(1.03)" : "scale(1)",
    }

    const commonProps = {
      className: classes,
      style,
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
    }

    if (as === "a" && href) {
      return (
        <a
          href={href}
          {...commonProps}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      )
    }

    return (
      <button ref={ref} {...commonProps} {...props}>
        {children}
      </button>
    )
  },
)
Button.displayName = "Button"

export { Button, type ButtonProps }
