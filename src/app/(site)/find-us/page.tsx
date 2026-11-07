import type { Metadata } from "next"
import Image from "next/image"
import { MapPin, ExternalLink } from "lucide-react"
import { getSiteSettings } from "@/lib/data/settings"
import { PageHero } from "@/components/ui/page-hero"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"

export const revalidate = 5400

export const metadata: Metadata = {
  title: "Как найти POIDEM POZHREM — Holiday Center, 2 этаж",
  description:
    "Мы находимся внутри Holiday Center на втором этаже. 97 Trần Hưng Đạo, Dương Đông, Phú Quốc. 4 простых шага — и вы у нас.",
}

const STEPS = [
  {
    n: 1,
    title: "Найдите\nHoliday Center",
    desc: "Мы находимся на главной улице Dương Đông",
    img: "/IMG_0935.webp",
    alt: "Витрина Holiday Center с вывеской POIDEM POZHREM",
  },
  {
    n: 2,
    title: "Зайдите\nв главный вход",
    desc: "Широкая лестница ведёт внутрь",
    img: "/IMG_0935.webp",
    alt: "Главный вход в Holiday Center с широкой лестницей",
  },
  {
    n: 3,
    title: "Поднимитесь\nна 2 этаж",
    desc: "Следуйте по лестнице прямо вверх",
    img: "/IMG_0935.webp",
    alt: "Красная лестница ведущая на второй этаж",
  },
  {
    n: 4,
    title: "Вы\nна 2 этаже",
    desc: "Поверните направо и следуйте указателям POIDEM POZHREM",
    img: "/IMG_0935.webp",
    alt: "Указатель POIDEM POZHREM на втором этаже",
  },
]

export default async function FindUsPage() {
  const { links } = await getSiteSettings()
  const { address, googleMaps, yandexMaps, googleMapsEmbed } = links

  return (
    <>
      <PageHero
        titleFont="body"
        align="center"
        breadcrumb={[{ label: "Как найти" }]}
        eyebrow="добро пожаловать"
        title="Как найти"
        accent="POIDEM POZHREM?"
        description={
          <>
            Мы находимся в <span className="font-semibold text-white">HOLIDAY CENTER</span> на{" "}
            <span className="font-semibold text-accent">2 этаже</span>. Четыре шага — и вы у нас.
          </>
        }
      />

      <Section className="pt-0">
        <SectionHeading
          eyebrow="4 простых шага"
          title="Дорога"
          accent="к нам"
          align="center"
          className="mb-5 lg:mb-6"
        />

        <div className="grid grid-cols-1 gap-3 min-[500px]:grid-cols-2 sm:gap-4 md:gap-5">
          {STEPS.map((s) => (
            <StepCard key={s.n} {...s} />
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <div className="relative overflow-hidden rounded-card border border-border-soft bg-surface/40 p-4 sm:p-5 md:p-6">
          <div className="pointer-events-none absolute inset-0 rounded-card shadow-[inset_0_0_60px_color-mix(in_srgb,var(--color-accent)_10%,transparent)]" />

          <div className="relative grid items-stretch gap-4 md:gap-6 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col items-center justify-center text-center">
              <p className="eyebrow mb-2">важно знать</p>
              <h2 className="font-black uppercase leading-none tracking-tight text-lg sm:text-xl md:text-2xl lg:text-4xl">
                Не ищите ресторан{" "}
                <span className="text-accent hero-accent-glow">с улицы!</span>
              </h2>
              <p className="mt-3 max-w-md text-sm text-white/70 lg:text-base">
                <span className="font-bold text-white">POIDEM POZHREM</span> внутри{" "}
                <span className="font-semibold text-white">HOLIDAY CENTER</span>,{" "}
                <span className="font-semibold text-accent">2 этаж</span>.
              </p>

              <div className="mt-4 flex min-w-0 items-center justify-center gap-2.5 rounded-xl border border-border-soft bg-surface/50 p-3 lg:p-4">
                <MapPin className="h-4 w-4 shrink-0 text-accent lg:h-5 lg:w-5" />
                <div className="min-w-0 text-left">
                  <div className="text-[10px] uppercase tracking-widest text-white/50 lg:text-xs">
                    адрес
                  </div>
                  <div className="mt-0.5 break-words text-[11px] font-semibold uppercase leading-snug sm:text-xs lg:text-base">
                    {address}
                  </div>
                </div>
              </div>

              <div className="mt-4 hidden w-full grid-cols-2 gap-4 lg:grid">
                <QrCard
                  href={googleMaps}
                  label="Google Maps"
                  dotColor="#4285F4"
                  src="/images/contacts/qr-google.png"
                  alt="QR-код Google Maps"
                />
                <QrCard
                  href={yandexMaps}
                  label="Яндекс Карты"
                  dotColor="#FC3F1D"
                  src="/images/contacts/qr-yandex.png"
                  alt="QR-код Яндекс Карты"
                />
              </div>
            </div>

            <div className="relative flex min-w-0 flex-col lg:justify-center">
              <div className="relative flex w-full flex-col overflow-hidden rounded-xl border border-border-soft transition-colors hover:border-accent lg:flex-1">
                <div className="relative aspect-[16/10] w-full bg-surface/30 lg:aspect-auto lg:min-h-0 lg:flex-1">
                  <iframe
                    src={googleMapsEmbed}
                    title="Карта расположения POIDEM POZHREM в Holiday Center"
                    className="absolute inset-0 h-full w-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <div className="flex min-w-0 shrink-0 items-center justify-between gap-2 border-t border-border-soft px-2.5 py-1.5">
                  <span className="min-w-0 truncate text-[10px] uppercase tracking-wider text-white/60">
                    {address}
                  </span>
                  <a
                    href={googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-accent-hover"
                  >
                    В картах <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="mt-4 hidden w-full grid-cols-2 gap-4 max-lg:grid">
                <QrCard
                  href={googleMaps}
                  label="Google Maps"
                  dotColor="#4285F4"
                  src="/images/contacts/qr-google.png"
                  alt="QR-код Google Maps"
                />
                <QrCard
                  href={yandexMaps}
                  label="Яндекс Карты"
                  dotColor="#FC3F1D"
                  src="/images/contacts/qr-yandex.png"
                  alt="QR-код Яндекс Карты"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

function StepCard({
  n,
  title,
  desc,
  img,
  alt,
}: {
  n: number
  title: string
  desc: string
  img: string
  alt: string
}) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-card border border-border-soft bg-surface/40 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_0_40px_color-mix(in_srgb,var(--color-accent)_20%,transparent)]">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={img}
          alt={alt}
          fill
          sizes="(max-width: 1280px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute right-3 top-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-accent/40 blur-md" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-accent text-xl font-black text-black shadow-[0_0_20px_var(--color-accent-dim)] sm:h-14 sm:w-14 sm:text-2xl">
              {n}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="whitespace-pre-line font-black uppercase leading-[1.05] tracking-tight text-base sm:text-xl md:text-2xl">
          {title}
        </h3>
        <p className="mt-2 text-sm font-semibold leading-snug text-accent sm:mt-3 sm:text-base">
          {desc}
        </p>
      </div>
    </div>
  )
}

function QrCard({
  href,
  label,
  dotColor,
  src,
  alt,
}: {
  href: string
  label: string
  dotColor: string
  src: string
  alt: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-border-soft bg-surface/40 p-2 transition hover:border-accent lg:flex-row lg:gap-3 lg:p-4"
    >
      <div className="relative aspect-square h-auto w-full shrink-0 overflow-hidden rounded-lg border border-border-soft bg-white lg:h-32 lg:w-32">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1023px) 45vw, 8rem"
          className="object-contain max-lg:object-contain"
        />
      </div>
      <div className="flex flex-col items-center lg:items-start">
        <div className="flex items-center gap-1.5 lg:gap-2">
          <span className="h-1.5 w-1.5 rounded-full lg:h-2 lg:w-2" style={{ backgroundColor: dotColor }} />
          <span className="text-[9px] uppercase tracking-widest text-white/60 lg:text-xs">
            сканируй
          </span>
        </div>
        <span className="mt-0.5 break-words text-center text-[11px] font-bold uppercase leading-tight text-white transition-colors group-hover:text-accent sm:text-sm lg:text-left lg:text-base">
          {label}
        </span>
      </div>
    </a>
  )
}
