import { ServiceCard } from "@/components/ui/service-card"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { services as servicesFallback } from "@/config/services"
import { filterEnabledServices } from "@/config/routes"
import type { ServiceItem } from "@/types"

interface ServicesGridProps {
  services?: ServiceItem[]
  title?: string
}

export function ServicesGrid({ services = servicesFallback, title }: ServicesGridProps) {
  const visibleServices = filterEnabledServices(services)

  return (
    <Section className="pt-0">
      {title && (
        <SectionHeading title={title} className="mb-5 lg:mb-6" />
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {visibleServices.map((service, index) => (
          <div
            key={service.id}
            className="animate-fade-up"
            style={{ animationDelay: `${Math.min(index * 40, 200)}ms` }}
          >
            <ServiceCard
              icon={service.icon}
              title={service.title}
              description={service.description}
              href={service.href}
            />
          </div>
        ))}
      </div>
    </Section>
  )
}
