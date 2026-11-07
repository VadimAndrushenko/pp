import Link from "next/link"
import { ArrowUpRight, Calendar, MapPin, Truck } from "lucide-react"
import { getSiteSettings } from "@/lib/data/settings"
import { OrderTrigger } from "@/components/ui/order-button"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

export async function ContactsActions() {
  const { links } = await getSiteSettings()

  const actions = [
    {
      href: links.bookingForm,
      icon: Calendar,
      kicker: "бронирование",
      title: "Забронировать столик",
      description: "Оставьте заявку — подтвердим бронь в мессенджере.",
      order: false,
    },
    {
      href: links.delivery,
      icon: Truck,
      kicker: "доставка",
      title: "Заказать доставку",
      description: "Еда, напитки и кальяны по всему острову.",
      order: true,
    },
    {
      href: "/find-us",
      icon: MapPin,
      kicker: "маршрут",
      title: "Как нас найти",
      description: "Holiday Center, 2 этаж — покажем дорогу по шагам.",
      order: false,
    },
  ]

  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="быстрые действия"
        title="Что хотите"
        accent="сделать?"
        className="mb-5 lg:mb-6"
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
        {actions.map(({ href, icon: Icon, kicker, title, description, order }, index) => {
          const className = `group relative flex min-h-[11rem] w-full flex-col justify-between overflow-hidden rounded-card border border-border-soft bg-surface/50 p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-card-glow-hover sm:p-5 md:min-h-[12rem] md:p-6 ${index === actions.length - 1 ? "col-span-2 md:col-span-1" : ""}`

          const content = (
            <>
              <span
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/10 opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
              />

              <span className="relative flex items-start justify-between gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/15 md:h-12 md:w-12">
                  <Icon className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.75} />
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:h-5 md:w-5" />
              </span>

              <span className="relative mt-5 block md:mt-8">
                <span className="eyebrow block tracking-[0.16em] md:tracking-[0.35em]">{kicker}</span>
                <span className="mt-1 block font-display text-sm font-bold uppercase leading-tight tracking-wide text-white transition-colors group-hover:text-accent md:text-xl">
                  {title}
                </span>
                <span className="mt-1.5 block text-[10px] leading-snug text-white/55 md:mt-2 md:text-sm">
                  {description}
                </span>
              </span>
            </>
          )

          return order ? (
            <OrderTrigger
              key={title}
              className={className}
              dialogTitle={title}
              dialogDescription="Выберите удобный мессенджер — уточним адрес, состав заказа и время доставки."
            >
              {content}
            </OrderTrigger>
          ) : (
            <Link key={title} href={href} className={className}>
              {content}
            </Link>
          )
        })}
      </div>
    </Section>
  )
}
