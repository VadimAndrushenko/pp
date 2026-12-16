import { Building, Wifi, Coffee, Wind, Tv, Snowflake } from "lucide-react"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getContent } from "@/i18n/content/get-content"

const amenityIcons = [Wifi, Coffee, Wind, Tv, Snowflake, Building]

export function HotelAmenities({ locale }: { locale?: string }) {
  const c = getContent(locale).hotel
  const amenities = c.amenities.map((item, index) => ({ ...item, icon: amenityIcons[index] }))
  return (
    <Section>
      <SectionHeading
        eyebrow={c.amenitiesEyebrow}
        title={c.amenitiesTitle}
        accent={c.amenitiesAccent}
        description={c.amenitiesDescription}
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
        {amenities.map(({ icon: Icon, title, description }) => (
          <FeatureCard
            key={title}
            icon={<Icon className="h-5 w-5" strokeWidth={1.75} />}
            title={title}
            description={description}
          />
        ))}
      </div>
    </Section>
  )
}
