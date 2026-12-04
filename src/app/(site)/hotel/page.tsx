import { HotelHero } from "@/components/sections/hotel/hotel-hero"
import { HotelAmenities } from "@/components/sections/hotel/hotel-amenities"
import { HotelCta } from "@/components/sections/hotel/hotel-cta"

export default function HotelPage() {
  return (
    <>
      <HotelHero />
      <HotelAmenities />
      <HotelCta />
    </>
  )
}
