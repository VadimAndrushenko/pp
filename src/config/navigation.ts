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
  icon: LucideIcon
}

/** Основная навигация сайта (desktop + mobile). */
export const MAIN_LINKS: MainLink[] = [
  { href: "/menu", icon: UtensilsCrossed },
  { href: "/events", icon: CalendarDays },
  { href: "/hookah", icon: Cigarette },
  { href: "/delivery", icon: Truck },
  { href: "/booking", icon: CalendarCheck },
  { href: "/gallery", icon: Camera },
]
