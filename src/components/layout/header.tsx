"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { ChevronDown, Clock, Languages, Phone } from "lucide-react"
import { workingHours as workingHoursFallback } from "@/config/links"
import { MAIN_LINKS, type MainLink } from "@/config/navigation"
import { useDictionary, useLocale } from "@/components/providers/locale-provider"
import { stripLocale, switchLocalePath, withLocale } from "@/lib/locale"
import { LOCALES, LOCALE_LABELS, type Locale } from "@/i18n/config"
import type { SiteSettings } from "@/lib/transformData"
import { cn } from "@/lib/cn"

interface HeaderProps {
  workingHours?: SiteSettings["workingHours"]
  workingHoursLabel?: string
}

export function Header({
  workingHours = workingHoursFallback,
  workingHoursLabel,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)
  const pathname = usePathname()
  const router = useRouter()
  const locale = useLocale()
  const dict = useDictionary()

  const labels: Record<string, string> = {
    "/menu": dict.common.menu,
    "/events": dict.common.events,
    "/hookah": dict.common.hookah,
    "/delivery": dict.common.delivery,
    "/booking": dict.common.booking,
    "/gallery": dict.common.gallery,
  }

  const localizedLinks: (MainLink & { localizedLabel: string; localizedHref: string })[] =
    MAIN_LINKS.map((link) => ({
      ...link,
      localizedLabel: labels[link.href],
      localizedHref: withLocale(link.href, locale),
    }))

  const activePath = stripLocale(pathname)
  const isActive = (href: string) => activePath === href || activePath.startsWith(`${href}/`)
  const currentLabel = dict.common.workingDaily || workingHoursLabel || workingHours.daily.label

  useEffect(() => {
    const handler = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 20)

      if (currentY > 100 && currentY > lastScrollY.current) {
        setHidden(true)
        setIsOpen(false)
      } else {
        setHidden(false)
      }

      lastScrollY.current = currentY
    }
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  const languageSwitcher = (
    <div className="relative">
      <button
        type="button"
        onClick={() => setLangOpen((value) => !value)}
        aria-label={dict.a11y.language}
        aria-expanded={langOpen}
        className="inline-flex items-center gap-1.5 rounded-full border border-border-soft px-3 py-2 text-xs text-white/65 transition-all duration-200 hover:border-accent/40 hover:text-accent xl:px-3.5 xl:py-2.5"
      >
        <Languages className="h-4 w-4 text-accent" />
        {locale.toUpperCase()}
        <ChevronDown className={cn("hidden h-3.5 w-3.5 transition-transform xl:block", langOpen && "rotate-180")} />
      </button>
      {langOpen && (
        <div className="absolute right-0 top-full z-[60] mt-2 min-w-28 overflow-hidden rounded-xl border border-border-soft bg-surface shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
          {LOCALES.map((code: Locale) => (
            <Link
              key={code}
              href={switchLocalePath(pathname, code)}
              onClick={(event) => {
                setLangOpen(false)
                const search = window.location.search
                if (!search) return
                event.preventDefault()
                router.push(`${switchLocalePath(pathname, code)}${search}`)
              }}
              className={cn(
                "flex items-center justify-between px-4 py-2.5 text-xs font-display uppercase tracking-wider transition-colors",
                code === locale ? "bg-accent/15 text-accent" : "text-white/70 hover:bg-white/5 hover:text-accent",
              )}
            >
              {LOCALE_LABELS[code]}
              <span className="text-[10px] text-white/40">{code.toUpperCase()}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b border-border-soft transition-all duration-500",
        hidden ? "-translate-y-full" : "translate-y-0",
        scrolled && "shadow-[0_4px_20px_rgba(0,0,0,0.5)]",
        scrolled ? "bg-[rgba(10,10,10,0.95)]" : "bg-bg",
      )}
      style={{
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="container flex items-center justify-between gap-3 py-5 min-[360px]:py-4 lg:gap-4 lg:py-3">
        <Link href={withLocale("/", locale)} onClick={() => setIsOpen(false)} className="shrink-0 group">
          <Image
            src="/logo.png"
            alt="POIDEM POZHREM"
            width={200}
            height={70}
            className="h-12 w-auto object-contain max-[450px]:hidden lg:h-14"
          />
          <Image
            src="/logo-mark.png"
            alt="POIDEM POZHREM"
            width={1563}
            height={1023}
            className="hidden w-auto object-contain max-[450px]:block h-12"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 font-display uppercase tracking-wider xl:gap-1.5">
          {localizedLinks.map(({ href, localizedHref, localizedLabel, icon: Icon }) => {
            const active = isActive(href)

            return (
              <Link
                key={href}
                href={localizedHref}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-1.5 py-2 text-xs font-bold transition-all duration-200 xl:gap-2 xl:px-3 xl:py-2.5 xl:text-sm",
                  active
                    ? "border-accent/50 bg-accent/10 text-accent"
                    : "border-white/10 bg-white/[0.03] text-white/70 hover:border-accent/35 hover:bg-accent/[0.07] hover:text-accent",
                )}
              >
                <Icon className="h-[18px] w-[18px] shrink-0 text-accent" strokeWidth={2} />
                {localizedLabel}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 text-xs font-display uppercase tracking-wider xl:gap-4">
          <div className="hidden xl:flex flex-col items-center gap-0.5 rounded-xl border border-accent/35 bg-accent/10 px-3 py-1.5 leading-none shadow-[0_0_18px_color-mix(in_srgb,var(--color-accent)_18%,transparent)]">
            <span className="text-[10px] text-white/80">{currentLabel}</span>
            <span className="text-xs font-bold text-accent">{workingHours.daily.hours}</span>
          </div>

          {languageSwitcher}

          <Link
            href={withLocale("/contacts", locale)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-display font-bold uppercase text-xs tracking-wider border-2 border-accent text-accent transition-[translate,box-shadow,background-color,border-color,color] duration-300 hover:-translate-y-0.5 hover:bg-accent/10 hover:shadow-[0_0_20px_color-mix(in_srgb,var(--color-accent)_40%,transparent)] xl:px-5 xl:py-2.5 xl:text-sm"
          >
            <Phone className="w-3.5 h-3.5" />
            {dict.header.contacts}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {languageSwitcher}

          <Link
            href={withLocale("/contacts", locale)}
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-accent px-3 py-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-accent transition-all duration-200 hover:bg-accent/10"
          >
            <Phone className="h-3.5 w-3.5" />
            {dict.header.contacts}
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-[5px]"
            aria-label={dict.a11y.openMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={cn(
                "block h-0.5 w-6 rounded-full transition-all duration-300 ease-in-out",
                isOpen && "translate-y-[7px] rotate-45",
                isOpen ? "bg-accent" : "bg-white",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-6 rounded-full transition-all duration-300 ease-in-out bg-white",
                isOpen && "opacity-0 scale-x-0"
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-6 rounded-full transition-all duration-300 ease-in-out",
                isOpen && "-translate-y-[7px] -rotate-45",
                isOpen ? "bg-accent" : "bg-white",
              )}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className="lg:hidden grid transition-all duration-500 ease-in-out bg-surface"
        style={{
          gridTemplateRows: isOpen ? "1fr" : "0fr",
        }}
      >
        <div className="overflow-hidden">
          <div className="container py-3 flex flex-col gap-4 text-sm font-display uppercase">
            <nav className="grid grid-cols-2 gap-2">
              {localizedLinks.map(({ href, localizedHref, localizedLabel, icon: Icon }) => {
                const active = isActive(href)

                return (
                  <Link
                    key={href}
                    href={localizedHref}
                    onClick={() => setIsOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border px-3 py-3 text-xs transition-colors duration-200",
                      active
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : "border-white/10 bg-white/[0.03] text-white/70 hover:border-accent/30 hover:text-accent",
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                    <span>{localizedLabel}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="relative overflow-hidden rounded-xl bg-accent px-3 py-2.5 text-black shadow-[0_0_28px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.24)_42%,transparent_65%)]" />
              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-bold">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black/40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-black" />
                  </span>
                  {currentLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-2.5 py-1 font-bold text-white">
                  <Clock className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                  {workingHours.daily.hours}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  )
}
