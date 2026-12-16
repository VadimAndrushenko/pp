import Link from "next/link"
import { ArrowUpRight, MessageCircle, MessageSquare, Phone, Send } from "lucide-react"
import type { ComponentType } from "react"
import { getSiteSettings } from "@/lib/data/settings"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"

interface Method {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  label: string
  value: string
  hint: string
  href: string
  color: string
}

const telegramHandle = (url: string, fallback: string) => {
  const match = url.match(/t\.me\/([^/?]+)/)
  return match ? `@${match[1]}` : fallback
}

export async function ContactsMethods({ locale }: { locale?: string }) {
  const c = getContent(locale).contacts
  const { links } = await getSiteSettings(locale)

  const CONTACT_METHODS: Method[] = [
    {
      icon: Phone,
      label: c.methodPhone,
      value: links.phone,
      hint: c.methodPhoneHint,
      href: links.phoneHref,
      color: "#FF3B30",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: links.phone,
      hint: c.methodChatHint,
      href: links.whatsapp,
      color: "#25D366",
    },
    {
      icon: Send,
      label: "Telegram",
      value: telegramHandle(links.telegram, "@poidem_po_zhrem"),
      hint: c.methodChatHint,
      href: links.telegram,
      color: "#229ED9",
    },
    {
      icon: MessageSquare,
      label: "Zalo",
      value: links.phone,
      hint: c.methodChatHint,
      href: links.zalo,
      color: "#0068FF",
    },
  ]

  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow={c.methodsEyebrow}
        title={c.methodsTitle}
        accent={c.methodsAccent}
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {CONTACT_METHODS.map((method) => {
          const Icon = method.icon
          return (
            <Link
              key={method.label}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-card border border-border-soft bg-surface/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-card-glow-hover sm:p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/15 sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </div>

              <div className="mt-4 min-w-0 sm:mt-5">
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/45">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: method.color }}
                  />
                  {method.label}
                </p>
                <p className="mt-1 truncate font-display text-base font-bold uppercase tracking-wide text-white transition-colors group-hover:text-accent sm:text-lg">
                  {method.value}
                </p>
                <p className="mt-1 text-xs text-white/50">{method.hint}</p>
              </div>

              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          )
        })}
      </div>
    </Section>
  )
}
