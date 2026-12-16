export interface DeliveryService {
  image: string
  href?: string
}

/** Форматы доставки на странице /delivery */
export const DELIVERY_SERVICES: DeliveryService[] = [
  {
    image: "/images/delivery/food.webp",
  },
  {
    image: "/images/delivery/hookah.webp",
    href: "/hookah/out",
  },
]
