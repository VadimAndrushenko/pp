import { Building, Wifi, Coffee, Wind, Tv, Snowflake } from "lucide-react"
import { FeatureCard } from "@/components/ui/feature-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

const amenities = [
  { icon: Wifi, title: "Wi-Fi", description: "Стабильный интернет в номерах и общих зонах" },
  { icon: Coffee, title: "Завтрак", description: "Начните день с блюд нашего ресторана" },
  { icon: Wind, title: "Кондиционер", description: "Комфортная температура в любое время" },
  { icon: Tv, title: "Телевизор", description: "Всё для спокойного вечера в номере" },
  { icon: Snowflake, title: "Холодильник", description: "Место для напитков и продуктов" },
  { icon: Building, title: "Сейф", description: "Храните ценные вещи без лишних забот" },
]

export function HotelAmenities() {
  return (
    <Section>
      <SectionHeading
        eyebrow="что внутри"
        title="Всё для"
        accent="комфортного отдыха"
        description="Продуманные детали, чтобы вы чувствовали себя как дома."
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
