export interface DeliveryService {
  image: string
  items: string[]
  href?: string
}

/** Форматы доставки на странице /delivery */
export const DELIVERY_SERVICES: DeliveryService[] = [
  {
    image: "/images/delivery/food.webp",
    items: ["Блюда", "Напитки", "Полуфабрикаты"],
  },
  {
    image: "/images/delivery/hookah.webp",
    href: "/hookah/out",
    items: ["Выездной кальян", "Табак", "Кальян в аренду"],
  },
]
