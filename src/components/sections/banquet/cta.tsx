import { ContactForm } from "@/components/forms/contact/contact-form"
import { getContent } from "@/i18n/content/get-content"

export function BanquetCta({ locale }: { locale?: string }) {
  const c = getContent(locale).banquet
  return (
    <ContactForm
      id="zayavka"
      title={c.ctaTitle}
      showContactMeta={false}
      showSocials={false}
      withDate
      withTime
      messageLabel={c.ctaMessageLabel}
      messagePlaceholder={c.ctaMessagePlaceholder}
      messageOptional
      submitLabel={c.ctaSubmit}
      submittedLabel={c.ctaSubmitted}
      footerHint={c.ctaFooterHint}
    />
  )
}
