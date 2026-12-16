"use client"

import { useState } from "react"
import { Loader2, Mail, Send } from "lucide-react"

import { sendNotification } from "@/lib/notify/client"
import { useSiteLinks } from "@/components/providers/site-links-provider"
import { useDictionary } from "@/components/providers/locale-provider"
import { ContactFormFields } from "./contact-form-fields"
import { ContactFormSocials } from "./contact-form-socials"
import { CONTACT_ERROR_CLS } from "./contact-form.constants"
import type { ContactFormProps } from "./contact-form.types"

export function ContactForm({
  title,
  showContactMeta = true,
  showSocials = true,
  withDate = false,
  withTime = false,
  messageLabel,
  messagePlaceholder,
  messageOptional = false,
  submitLabel,
  submittedLabel,
  footerHint,
  id,
  className,
}: ContactFormProps) {
  const links = useSiteLinks()
  const dict = useDictionary()
  const form = dict.contactForm
  const resolvedTitle = title ?? form.defaultTitle
  const resolvedMessageLabel = messageLabel ?? form.message
  const resolvedMessagePlaceholder = messagePlaceholder ?? form.messagePlaceholder
  const resolvedSubmit = submitLabel ?? form.submit
  const resolvedSubmitted = submittedLabel ?? form.submitted
  const resolvedFooterHint = footerHint ?? form.footerHint
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const val = (name: string) => String(data.get(name) ?? "").trim()

    setStatus("sending")

    const result = await sendNotification({
      type: "contact_request",
      data: {
        title: resolvedTitle,
        name: val("name"),
        contact: val("contact"),
        date: withDate && val("date") ? val("date") : undefined,
        time: withTime && val("time") ? val("time") : undefined,
        message: val("message") || undefined,
      },
    })

    setStatus(result.ok ? "sent" : "error")
  }

  return (
    <section id={id} className={`section-py scroll-mt-24 ${className ?? ""}`}>
      <div className="relative overflow-hidden rounded-card border border-border-soft bg-surface/40 p-5 sm:p-8 shadow-card-glow backdrop-blur-sm">
        {/* Декоративный акцент в углу */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-accent-dim), transparent 70%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-24 h-56 w-56 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-accent-dim), transparent 70%)" }}
        />

        <div className="relative mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
            {resolvedTitle}
          </h3>
          {showContactMeta && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/65">
              <a
                href={`mailto:${links.email}?subject=${encodeURIComponent(resolvedTitle)}`}
                className="flex items-center gap-1 transition-colors hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5 text-accent" /> {links.email}
              </a>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          data-testid="contact-form"
          className="relative grid grid-cols-1 gap-4 lg:grid-cols-2"
        >
          <ContactFormFields
            withDate={withDate}
            withTime={withTime}
            messageLabel={resolvedMessageLabel}
            messagePlaceholder={resolvedMessagePlaceholder}
            messageOptional={messageOptional}
          />

          {status === "error" && (
            <p className={CONTACT_ERROR_CLS}>
              {form.error}
            </p>
          )}

          <button
            type="submit"
            data-testid="contact-form-submit"
            disabled={status === "sending" || status === "sent"}
            className="hover-lift group flex items-center justify-center gap-2 rounded-card bg-accent py-4 font-display text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-accent-hover disabled:opacity-70 lg:col-span-2"
          >
            {status === "sending" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            )}
            {status === "sent" ? resolvedSubmitted : resolvedSubmit}
          </button>

          <p className="text-center text-xs text-white/45 lg:col-span-2">
            {resolvedFooterHint}
          </p>
        </form>

        {showSocials && <ContactFormSocials />}
      </div>
    </section>
  )
}
