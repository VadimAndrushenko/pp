import type { MenuDish } from "@/data/menu"
import type { ChatContactId } from "@/config/contact-methods"

export type CartStep = "cart" | "checkout" | "done"

export interface CheckoutForm {
  name: string
  address: string
  comment: string
  contact: ChatContactId
  telegram: string
  phone: string
  location: { lat: number; lng: number } | null
}

export interface AllDish {
  key: string
  dish: MenuDish
  menuTitle: string
  sectionTitle: string
  menuGroup: string
}
