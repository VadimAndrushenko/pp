import type { Metadata } from "next"

import { getSiteSettings } from "@/lib/data/settings"
import { PageHero } from "@/components/ui/page-hero"
import { FindUsSteps } from "@/components/sections/find-us/find-us-steps"
import { LocationCard } from "@/components/sections/find-us/location-card"

export const metadata: Metadata = {
  title: "Как найти POIDEM POZHREM — Holiday Center, 2 этаж",
  description:
    "Мы находимся внутри Holiday Center на втором этаже. 97 Trần Hưng Đạo, Dương Đông, Phú Quốc. 4 простых шага — и вы у нас.",
}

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

      <FindUsSteps />

      <LocationCard
        address={address}
        googleMaps={googleMaps}
        yandexMaps={yandexMaps}
        googleMapsEmbed={googleMapsEmbed}
      />
    </>
  )
}
