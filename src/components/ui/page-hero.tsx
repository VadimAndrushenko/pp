import Image from "next/image"
import type { ReactNode } from "react"
import { Breadcrumb, type BreadcrumbItem } from "@/components/layout/breadcrumb"
import { cn } from "@/components/lib/utils"

interface PageHeroFact {
  icon?: ReactNode
  label: string
  value: string
}

interface PageHeroMedia {
  src: string
  alt: string
  priority?: boolean
  sizes?: string
}

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  accent?: ReactNode
  description?: ReactNode
  breadcrumb?: BreadcrumbItem[]
  facts?: PageHeroFact[]
  media?: PageHeroMedia
  mediaBottomFade?: boolean
  align?: "left" | "center"
  className?: string
  titleClassName?: string
  titleFont?: "display" | "body"
}

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  breadcrumb,
  facts,
  media,
  mediaBottomFade = false,
  align = "left",
  className,
  titleClassName,
  titleFont = "display",
}: PageHeroProps) {
  const centered = align === "center"
  const split = Boolean(media) && !centered

  const content = (
    <div
      className={cn(
        "relative z-10 min-w-0 animate-fade-up",
        split && "max-w-2xl lg:max-w-[54%]",
        centered && "mx-auto max-w-4xl text-center",
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow mb-4 flex items-center gap-3", centered && "justify-center")}>
          {eyebrow}
        </p>
      )}

      <h1
        className={cn(
          "uppercase leading-[0.95] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
          titleFont === "display" ? "font-display font-bold" : "font-body font-black",
          titleClassName,
        )}
      >
        {title}
        {accent && (
          <>
            <br />
            <span className="text-accent hero-accent-glow">{accent}</span>
          </>
        )}
      </h1>

      {description && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      )}

      {facts && facts.length > 0 && (
        <div
          className={cn(
            "mt-7 flex flex-wrap gap-3 max-sm:mt-5 max-sm:gap-1.5",
            centered && "justify-center",
          )}
        >
          {facts.map((fact) => (
            <span
              key={`${fact.label}-${fact.value}`}
              className="inline-flex min-h-14 items-center gap-4 rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.075] via-white/[0.04] to-white/[0.02] px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-sm max-sm:min-h-8 max-sm:gap-1.5 max-sm:rounded-md max-sm:px-2.5 max-sm:py-1.5"
            >
              {fact.icon && (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent ring-1 ring-inset ring-accent/15 max-sm:h-6 max-sm:w-6 max-sm:rounded">
                  {fact.icon}
                </span>
              )}

              <span className="flex flex-col leading-tight">
                <span className="text-xs uppercase tracking-[0.2em] text-white/50 max-sm:text-[8px] max-sm:tracking-[0.12em]">
                  {fact.label}
                </span>

                <span className="text-base font-semibold text-white max-sm:text-[10px]">
                  {fact.value}
                </span>
              </span>
            </span>
          ))}
        </div>
      )}
    </div>
  )

  if (split && media) {
    return (
      <section
        className={cn(
          "relative left-1/2 isolate -mt-4 w-screen -translate-x-1/2 overflow-hidden pb-[var(--spacing-section)]",
          className,
        )}
      >
        <div className="relative isolate overflow-hidden">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority={media.priority}
            sizes={media.sizes ?? "100vw"}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/25 lg:via-black/60 lg:to-transparent" />
          {mediaBottomFade ? (
            <div className="absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-black to-transparent" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/25" />
          )}

          <div className="container relative z-10 pt-8 lg:pt-12">
            {breadcrumb && <Breadcrumb items={breadcrumb} />}

            <div className="flex min-h-[20rem] items-center lg:min-h-[27rem]">
              {content}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={cn("section-py relative isolate", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-16 -z-10 h-[26rem] overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-3xl" />
        <div className="absolute -right-24 top-10 h-52 w-52 rounded-full bg-accent/[0.05] blur-3xl" />
      </div>

      {breadcrumb && <Breadcrumb items={breadcrumb} />}

      <div className={cn("relative", centered && "text-center")}>{content}</div>
    </section>
  )
}
