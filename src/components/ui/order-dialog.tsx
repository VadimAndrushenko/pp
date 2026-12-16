"use client"

import { useEffect } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import type { CSSProperties, ComponentType } from "react"
import { ArrowRight, ArrowUpRight, UtensilsCrossed, X } from "lucide-react"
import { useSiteLinks } from "@/components/providers/site-links-provider"
import { useDictionary, useLocale } from "@/components/providers/locale-provider"
import { withLocale } from "@/lib/locale"
import {
  CHAT_CONTACTS,
  PHONE_CONTACT,
} from "@/config/contact-methods"
import {
  ORDER_DIALOG_SOCIALS,
  SOCIALS,
  type SocialId,
} from "@/config/socials"
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons"

type IconComponent = ComponentType<{ className?: string }>

interface OrderDialogProps {
  onClose: () => void
  title?: string
  description?: string
}

interface ContactMethod {
  label: string
  value: string
  href: string
  brand: string
  icon: IconComponent
}

interface SocialLink {
  label: string
  href: string
  brand: string
  icon: IconComponent
}

const SOCIAL_ICONS: Record<SocialId, IconComponent> = {
  telegram: TelegramIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  tiktok: TikTokIcon,
}

export function OrderDialog({
  onClose,
  title,
  description,
}: OrderDialogProps) {
  const dict = useDictionary()
  const locale = useLocale()
  const dialog = dict.orderDialog
  const resolvedTitle = title ?? dialog.title
  const resolvedDescription = description ?? dialog.description
  const links = useSiteLinks()

  useEffect(() => {
    const bodyOverflow = document.body.style.overflow
    const htmlOverflow = document.documentElement.style.overflow

    document.body.style.overflow = "hidden"
    document.documentElement.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = bodyOverflow
      document.documentElement.style.overflow = htmlOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [onClose])

  const contactMethods: ContactMethod[] = [
    ...CHAT_CONTACTS.map(({ id, label, linkKey, color, Icon }) => ({
      label,
      value:
        id === "telegram"
          ? links.telegram.replace(/^https?:\/\/(?:t\.me|telegram\.me)\//, "@")
          : links.phone,
      href: links[linkKey],
      brand: color,
      icon: Icon,
    })),
    {
      label: dialog.call,
      value: links.phone,
      href: links.phoneHref,
      brand: PHONE_CONTACT.color,
      icon: PHONE_CONTACT.Icon,
    },
  ]

  const socials: SocialLink[] = ORDER_DIALOG_SOCIALS.map((id) => ({
    label: SOCIALS[id].label,
    href: links[SOCIALS[id].linkKey],
    brand: SOCIALS[id].color,
    icon: SOCIAL_ICONS[id],
  }))

  return createPortal(
    <div
      className="fixed inset-0 z-100 flex animate-overlay-enter items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={resolvedTitle}
        className="relative w-full max-w-2xl animate-modal-enter overflow-hidden rounded-card border border-accent/35 bg-surface shadow-[0_0_80px_-20px_color-mix(in_srgb,var(--color-accent)_45%,transparent)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-24 h-64 w-64 rounded-full bg-accent/[0.07] blur-3xl"
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

        <button
          type="button"
          onClick={onClose}
          aria-label={dict.a11y.close}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white/65 transition-all duration-200 hover:rotate-90 hover:border-accent/50 hover:text-accent sm:right-4 sm:top-4"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        <div className="relative p-4 pt-6 sm:p-7 sm:pt-8">
          <p className="eyebrow mb-2 sm:mb-3">{dialog.contactUs}</p>
          <h2 className="pr-10 font-display text-2xl font-bold uppercase leading-none tracking-tight text-white sm:text-4xl">
            {resolvedTitle}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60 sm:mt-3 sm:text-base">
            {resolvedDescription}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-2.5">
            {contactMethods.map((method) => {
              const Icon = method.icon

              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={onClose}
                  className="group relative flex flex-col items-center gap-1.5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-2.5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand) hover:bg-white/[0.06] hover:shadow-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-row sm:gap-3.5 sm:p-3.5 sm:text-left"
                  style={{ "--brand": method.brand } as CSSProperties}
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11"
                    style={{
                      color: method.brand,
                      borderColor: `color-mix(in srgb, ${method.brand} 22%, transparent)`,
                      backgroundColor: `color-mix(in srgb, ${method.brand} 11%, transparent)`,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-white sm:text-sm">
                      {method.label}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-white/50 sm:text-sm">
                      {method.value}
                    </span>
                  </span>

                  <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--brand) sm:block" />
                </a>
              )
            })}

            <Link
              href={withLocale("/menu", locale)}
              className="group relative col-span-2 flex items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-white/[0.06] hover:shadow-accent-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-3.5 sm:p-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent sm:h-11 sm:w-11">
                <UtensilsCrossed className="h-5 w-5" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-white sm:text-sm">
                  {dialog.goToMenu}
                </span>
                <span className="mt-0.5 block truncate text-[10px] text-white/50 sm:text-sm">
                  {dialog.menuHint}
                </span>
              </span>

              <ArrowRight className="h-4 w-4 shrink-0 text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" />
            </Link>
          </div>

          <div className="mt-4 border-t border-white/10 pt-4 sm:mt-6 sm:pt-5">
            <p className="eyebrow mb-3">{dialog.socials}</p>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] text-white/55 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand) hover:text-(--brand) hover:shadow-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-10 sm:w-10"
                    style={{ "--brand": social.brand } as CSSProperties}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
