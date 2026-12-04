export type SocialId = "telegram" | "instagram" | "facebook" | "youtube" | "tiktok"

export interface SocialMeta {
  label: string
  /** Ключ ссылки в SiteSettings["links"] */
  linkKey: SocialId
  /** Фирменный цвет для подсветки */
  color: string
}

export const SOCIALS: Record<SocialId, SocialMeta> = {
  telegram: { label: "Telegram", linkKey: "telegram", color: "var(--color-telegram)" },
  instagram: { label: "Instagram", linkKey: "instagram", color: "#E4405F" },
  facebook: { label: "Facebook", linkKey: "facebook", color: "#1877F2" },
  youtube: { label: "YouTube", linkKey: "youtube", color: "#FF0000" },
  tiktok: { label: "TikTok", linkKey: "tiktok", color: "#00F2EA" },
}

/** Наборы соцсетей для разных блоков сайта. */
export const CONTACT_FORM_SOCIALS: SocialId[] = [
  "telegram",
  "instagram",
  "facebook",
  "youtube",
]

export const FOOTER_SOCIALS: SocialId[] = ["instagram", "youtube", "tiktok", "telegram"]

export const ORDER_DIALOG_SOCIALS: SocialId[] = [
  "instagram",
  "telegram",
  "youtube",
  "tiktok",
]
