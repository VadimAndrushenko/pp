import { CalendarHeart, Mic2, Users } from "lucide-react"
import { PageHero } from "@/components/ui/page-hero"
import { getContent } from "@/i18n/content/get-content"

export function BanquetHero({ locale }: { locale?: string }) {
  const c = getContent(locale).banquet
  return (
    <PageHero
      locale={locale}
      breadcrumb={[{ label: c.breadcrumb }]}
      eyebrow={c.eyebrow}
      title={c.title}
      accent={c.accent}
      description={c.description}
      facts={[
        { icon: <Users className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.hall, value: c.facts.hallValue },
        { icon: <Mic2 className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.stage, value: c.facts.stageValue },
        { icon: <CalendarHeart className="h-4 w-4" strokeWidth={1.75} />, label: c.facts.formats, value: c.facts.formatsValue },
      ]}

    />
  )
}
