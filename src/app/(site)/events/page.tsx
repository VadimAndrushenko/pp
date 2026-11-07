import type { Metadata } from "next"
import { PartyPopper } from "lucide-react"

import { EventsList } from "@/components/sections/events/events-list"
import { CtaPanel } from "@/components/ui/cta-panel"
import { PageHero } from "@/components/ui/page-hero"
import { getEvents } from "@/lib/payload/events"
import { transformEvents, sortEventsByStart } from "@/lib/transformData"
import { getSiteSettings } from "@/lib/data/settings"

export const revalidate = 5400

export const metadata: Metadata = {
  title: "Расписание мероприятий — Poidem Pozhrem",
  description:
    "Караоке-батлы, квизы, живая музыка, шоу и бизнес-встречи. Каждый день что-то происходит — выбирайте своё событие.",
}

export default async function EventsPage() {
  const events = sortEventsByStart(await getEvents().then((docs) => transformEvents(docs)))
  const { links } = await getSiteSettings()

  return (
    <>
      <PageHero
        titleFont="body"
        breadcrumb={[{ label: "События" }]}
        eyebrow="каждый день — что-то происходит"
        title="Расписание"
        accent="мероприятий"
        description="Караоке-батлы, квизы, живая музыка и вечеринки. Приходите на своё событие — вход часто свободный, а атмосфера всегда бесплатно."
      />

      <EventsList events={events} />

      <CtaPanel
        icon={<PartyPopper className="h-6 w-6" strokeWidth={1.75} />}
        eyebrow="хотите бронь на событие?"
        title="Забронируйте стол"
        description="Напишите нам — забронируем стол у сцены и подскажем, что ждёт в этот вечер."
        primary={{ href: links.bookingForm, label: "Забронировать" }}
        secondary={{ href: "/contacts", label: "Связаться с нами" }}
      />
    </>
  )
}
