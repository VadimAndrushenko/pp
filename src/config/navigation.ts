import {
  CalendarCheck,
  CalendarDays,
  Camera,
  Cigarette,
  Truck,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react"

export interface MainLink {
  href: string
  label: string
  icon: LucideIcon
}

/** Основная навигация сайта (desktop + mobile). */
export const MAIN_LINKS: MainLink[] = [
  { href: "/menu", label: "Меню", icon: UtensilsCrossed },
  { href: "/events", label: "Афиша", icon: CalendarDays },
  { href: "/hookah", label: "Кальяны", icon: Cigarette },
  { href: "/delivery", label: "Доставка", icon: Truck },
  { href: "/booking", label: "Бронь", icon: CalendarCheck },
  { href: "/gallery", label: "Как у нас", icon: Camera },
]
