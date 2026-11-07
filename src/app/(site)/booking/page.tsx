import type { Metadata } from "next"
import Link from "next/link"
import {
  AlarmClock,
  CalendarHeart,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from "lucide-react"

import { BookingForm } from "@/components/sections/booking/booking-form"
import { PageHero } from "@/components/ui/page-hero"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { getSiteSettings } from "@/lib/data/settings"

export const revalidate = 5400

export const metadata: Metadata = {
  title: "Забронировать столик — Poidem Pozhrem",
  description:
    "Бронирование столика в ресторане «Пойдём Пожрём» на Фукуоке. Выберите дату, время, количество гостей и зону — перезвоним и подтвердим бронь.",
}

const STEPS = [
  {
    step: "01",
    title: "Оставляете заявку",
    description: "Заполняете форму — это занимает минуту и ни к чему не обязывает.",
  },
  {
    step: "02",
    title: "Мы перезваниваем",
    description: "Подтверждаем время, зону и любые пожелания по телефону.",
  },
  {
    step: "03",
    title: "Стол ваш",
    description: "Встречаем вас, накрываем стол. Остальное — наша забота.",
  },
]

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

          <aside className="flex flex-col gap-4">
            <div className="rounded-card border border-border-soft bg-surface/60 p-6 backdrop-blur-sm">
              <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                Не ждать звонка
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Напишите нам — ответим в том же мессенджере.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border-soft px-4 py-3 transition-all duration-300 hover:border-[#25D366] hover:text-[#25D366]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366]/15">
                    <MessageCircle className="h-4 w-4 text-[#25D366]" strokeWidth={2} />
                  </span>
                  <span className="text-sm font-semibold">WhatsApp</span>
                </a>

                <a
                  href={links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border-soft px-4 py-3 transition-all duration-300 hover:border-[#229ED9] hover:text-[#229ED9]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#229ED9]/15">
                    <MessageCircle className="h-4 w-4 text-[#229ED9]" strokeWidth={2} />
                  </span>
                  <span className="text-sm font-semibold">Telegram</span>
                </a>

                <a
                  href={phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-border-soft px-4 py-3 transition-all duration-300 hover:border-accent hover:text-accent"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10">
                    <Phone className="h-4 w-4 text-accent" strokeWidth={2} />
                  </span>
                  <span className="text-sm font-semibold">{phone}</span>
                </a>
              </div>
            </div>

            <div className="rounded-card border border-border-soft bg-surface/60 p-6 backdrop-blur-sm">
              <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                Где мы находимся
              </h2>
              <p className="mt-3 flex items-start gap-2.5 text-sm text-white/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
                {addressFull}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Link
                  href="/find-us"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/15 hover:shadow-[0_0_22px_-6px_var(--color-accent)] active:translate-y-0"
                >
                  Как добраться
                  <MapPin
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>

                <a
                  href={googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-border-soft px-3 py-1.5 text-xs font-semibold text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.04] hover:text-white active:translate-y-0"
                >
                  Google Карты
                  <ExternalLink
                    className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          eyebrow="всё просто"
          title="Как проходит"
          accent="бронирование"
          className="mb-5 lg:mb-6"
        />

        <div className="accent-panel p-6 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute inset-0 rounded-card shadow-[inset_0_0_60px_color-mix(in_srgb,var(--color-accent)_12%,transparent)]" />
          <div className="relative">
            <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {STEPS.map(({ step, title, description }) => (
                <li key={step}>
                  <span className="font-display text-4xl font-bold text-accent drop-shadow-accent">
                    {step}
                  </span>
                  <p className="mt-2 font-display text-base font-bold uppercase tracking-wide text-white">
                    {title}
                  </p>
                  <p className="mt-1.5 text-sm text-white/60">{description}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap gap-4 border-t border-border-soft pt-5 text-sm text-white/55">
              <span className="flex items-center gap-2">
                <AlarmClock className="h-4 w-4 text-accent" strokeWidth={1.75} />
                Работаем ежедневно 24/7
              </span>
              <span className="flex items-center gap-2">
                <CalendarHeart className="h-4 w-4 text-accent" strokeWidth={1.75} />
                Банкеты и события — по договорённости
              </span>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
