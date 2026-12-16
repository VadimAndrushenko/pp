import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"

export function GalleryReportsHeading({
  title,
  subtitle,
  locale,
}: {
  title: string
  subtitle: string
  locale?: string
}) {
  const c = getContent(locale).gallery
  return (
    <SectionHeading
      id="reports"
      eyebrow={c.reportsEyebrow}
      title={title}
      description={subtitle}
      className="mb-5 scroll-mt-20 lg:mb-6"
    />
  )
}
