import { Sparkles } from "lucide-react"
import { cn } from "@/lib/cn"
import { Section } from "@/components/ui/section"
import { getContent } from "@/i18n/content/get-content"
import { getLocale } from "@/i18n/config"

interface EventDescriptionProps {
  description: string
  locale?: string
}

function splitSentences(text: string) {
  return text
    .split(/(?<=[.!?…])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
}

function getLeadParts(sentence: string) {
  const parts = sentence
    .split(",")
    .map((part) => part.trim().replace(/[.!?…]+$/, ""))
    .filter(Boolean)

  if (parts.length < 3) return null
  if (parts.some((part) => part.split(/\s+/).length > 7)) return null

  return parts
}

function BeatGrid({ parts }: { parts: string[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {parts.map((part, index) => (
        <div
          key={part}
          className={cn(
            "relative flex items-start gap-3 overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] via-white/[0.025] to-transparent p-3.5 sm:p-4",
            parts.length % 2 === 1 && index === parts.length - 1 && "sm:col-span-2",
          )}
        >
          <span className="font-display text-xs font-extrabold leading-none text-accent/80">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="font-display text-sm font-bold uppercase leading-snug tracking-wide text-white">
            {part}
          </p>
        </div>
      ))}
    </div>
  )
}

function ClosingCallout({ children, className }: { children: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-accent/25 bg-accent/[0.08] p-4 sm:p-5",
        className,
      )}
    >
      <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
      <p className="font-display text-base font-bold uppercase leading-snug tracking-wide text-white sm:text-lg">
        {children}
      </p>
    </div>
  )
}

export function EventDescription({ description, locale }: EventDescriptionProps) {
  const content = getContent(getLocale(locale)).eventDetail
  const sentences = splitSentences(description)

  if (sentences.length === 0) return null

  const isSingle = sentences.length === 1
  const lead = isSingle ? null : sentences[0]
  const closing = sentences[sentences.length - 1]
  const middle = sentences.length > 2 ? sentences.slice(1, -1) : []
  const leadParts = lead ? getLeadParts(lead) : null
  const singleParts = isSingle ? getLeadParts(closing) : null

  return (
    <Section className="pt-0">
      <div className="relative isolate overflow-hidden rounded-card border border-white/10 bg-[#080808] p-5 sm:p-7 lg:p-9">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:38px_38px]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-[80px]"
        />

        <div className="relative z-10 grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <div>
            <p className="eyebrow">{content.descriptionEyebrow}</p>
            <h2 className="section-title mt-3 text-white">
              {content.descriptionTitle}
              <br />
              <span className="text-accent">{content.descriptionAccent}</span>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white md:text-base">
              {content.descriptionSubtitle}
            </p>
          </div>

          <div className="min-w-0 border-t border-white/10 pt-4 lg:border-t-0 lg:pt-0">
            {isSingle ? (
              singleParts ? (
                <BeatGrid parts={singleParts} />
              ) : (
                <ClosingCallout>{closing}</ClosingCallout>
              )
            ) : (
              <>
                {leadParts ? (
                  <BeatGrid parts={leadParts} />
                ) : (
                  <p className="text-lg font-semibold leading-relaxed text-white sm:text-xl lg:text-2xl">
                    {lead}
                  </p>
                )}

                {middle.length > 0 && (
                  <div className="mt-4 space-y-3 text-sm font-medium leading-relaxed text-accent md:text-base">
                    {middle.map((sentence) => (
                      <p key={sentence}>{sentence}</p>
                    ))}
                  </div>
                )}

                <ClosingCallout className="mt-5">{closing}</ClosingCallout>
              </>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}
