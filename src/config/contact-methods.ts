import { MessageCircle, MessageSquare, Phone, Send } from "lucide-react"
import type { ComponentType } from "react"

export type ChatContactId = "telegram" | "whatsapp" | "zalo"
export type ContactMethodId = ChatContactId | "phone"

type ContactIcon = ComponentType<{ className?: string; strokeWidth?: number }>

export interface ContactMethodMeta {
  id: ContactMethodId
  label: string
  /** Ключ ссылки в SiteSettings["links"] */
  linkKey: "telegram" | "whatsapp" | "zalo" | "phoneHref"
  color: string
  Icon: ContactIcon
}

export const CHAT_CONTACTS: (ContactMethodMeta & { id: ChatContactId })[] = [
  { id: "telegram", label: "Telegram", linkKey: "telegram", color: "var(--color-telegram)", Icon: Send },
  { id: "whatsapp", label: "WhatsApp", linkKey: "whatsapp", color: "var(--color-whatsapp)", Icon: MessageCircle },
  { id: "zalo", label: "Zalo", linkKey: "zalo", color: "#0068FF", Icon: MessageSquare },
]

export const PHONE_CONTACT: ContactMethodMeta = {
  id: "phone",
  label: "Позвонить",
  linkKey: "phoneHref",
  color: "var(--color-accent)",
  Icon: Phone,
}
