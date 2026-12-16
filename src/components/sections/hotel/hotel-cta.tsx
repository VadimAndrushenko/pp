import { BedDouble } from "lucide-react"
import { CtaPanel } from "@/components/ui/cta-panel"
import { getContent } from "@/i18n/content/get-content"
import { withLocale } from "@/lib/locale"

export function HotelCta({ locale }: { locale?: string }) {
  const c = getContent(locale).hotel
  return (
    <CtaPanel
      icon={<BedDouble className="h-6 w-6" strokeWidth={1.75} />}
      eyebrow={c.ctaEyebrow}
      title={c.ctaTitle}
      description={c.ctaDescription}
      primary={{ href: withLocale("/contacts", locale), label: c.ctaPrimary }}
      secondary={{ href: withLocale("/booking", locale), label: c.ctaSecondary }}
    />
  )
}
