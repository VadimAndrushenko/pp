import { PageHero } from "@/components/ui/page-hero"
import { getContent } from "@/i18n/content/get-content"

export function GalleryHeading({ title, locale }: { title: string; locale?: string }) {
  const c = getContent(locale).gallery
  return (
    <PageHero
      locale={locale}
      titleFont="body"
      breadcrumb={[{ label: c.breadcrumb }]}
      eyebrow={c.eyebrow}
      title={title}
      accent={c.accent}
      description={c.description}
    />
  )
}
