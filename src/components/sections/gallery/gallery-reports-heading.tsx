import { SectionHeading } from "@/components/ui/section-heading"

export function GalleryReportsHeading({
  title,
  subtitle,
}: {
  title: string
  subtitle: string
}) {
  return (
    <SectionHeading
      id="reports"
      eyebrow="смотрите, как это было"
      title={title}
      description={subtitle}
      className="mb-5 scroll-mt-20 lg:mb-6"
    />
  )
}
