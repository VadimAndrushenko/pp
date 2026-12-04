import type { Metadata } from "next"
import { Clock, Sparkles, Users } from "lucide-react"

import { BookingForm } from "@/components/forms/booking/booking-form"
import { BookingContactAside } from "@/components/sections/booking/booking-contact-aside"
import { BookingSteps } from "@/components/sections/booking/booking-steps"
import { PageHero } from "@/components/ui/page-hero"
import { Section } from "@/components/ui/section"
import { getSiteSettings } from "@/lib/data/settings"

export const metadata: Metadata = {
  title: "Забронировать столик — Poidem Pozhrem",
  description:
    "Бронирование столика в ресторане «Пойдём Пожрём» на Фукуоке. Выберите дату, время, количество гостей и зону — перезвоним и подтвердим бронь.",
}

export default async function BookingPage() {
  const { links } = await getSiteSettings()
  const { addressFull, googleMaps, phone, phoneHref } = links

  return (
    <>
      <PageHero
        titleFont="body"
        breadcrumb={[{ label: "Бронирование" }]}
        eyebrow="бронь столика за пару минут"
        title="Забронировать"
        accent="столик"
        description="Выберите дату, время и количество гостей — перезвоним, подтвердим бронь и подскажем лучшую зону под вашу компанию."
        facts={[
          { icon: <Clock className="h-4 w-4" strokeWidth={1.75} />, label: "Работаем", value: "24/7" },
          { icon: <Users className="h-4 w-4" strokeWidth={1.75} />, label: "Компании", value: "До 60 гостей" },
          { icon: <Sparkles className="h-4 w-4" strokeWidth={1.75} />, label: "Зоны", value: "Любая" },
        ]}
      />

      <Section className="pt-0">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          <div className="lg:col-span-2">
            <BookingForm />
          </div>

          <BookingContactAside
            whatsapp={links.whatsapp}
            telegram={links.telegram}
            phone={phone}
            phoneHref={phoneHref}
            addressFull={addressFull}
            googleMaps={googleMaps}
          />
        </div>
      </Section>

      <BookingSteps />
    </>
  )
}
