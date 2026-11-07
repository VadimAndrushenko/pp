import { PageHero } from "@/components/ui/page-hero"

export function GalleryHeading({ title }: { title: string }) {
  return (
    <PageHero
      titleFont="body"
      breadcrumb={[{ label: "Как у нас" }]}
      eyebrow="жизнь ресторана на Фукуоке"
      title={title}
      accent="ресторана"
      description="Караоке, вечеринки, живая музыка и тёплые вечера. Смотрите фото и видеоотчёты — и почувствуйте атмосферу ещё до визита."
    />
  )
}
