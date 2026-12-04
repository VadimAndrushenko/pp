import type { CheckoutForm } from "./cart.types"

export const BADGE_FILTERS = [
  { label: "Все", value: null },
  { label: "Веганское", value: "веганское блюдо" },
  { label: "Вегетарианское", value: "вегетарианское блюдо" },
  { label: "Без сахара", value: "без добавленного сахара" },
] as const

export const DEFAULT_CHECKOUT_FORM: CheckoutForm = {
  name: "",
  address: "",
  comment: "",
  contact: "telegram",
  telegram: "",
  phone: "",
  location: null,
}

export const CHECKOUT_STORAGE_KEY = "pp-checkout"

export const FIELD_CLS =
  "w-full px-4 py-3.5 rounded-xl bg-bg/70 border border-border-soft/50 text-base text-white placeholder:text-white/45 outline-none transition-all duration-300 focus:border-accent focus:shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_25%,transparent)]"

export const LABEL_CLS = "block font-display uppercase tracking-wider text-sm text-white/65 mb-2"

export const ICON_BTN_CLS =
  "flex items-center justify-center w-9 h-9 rounded-full border border-border-soft/50 text-white/65 transition-all duration-200 hover:text-accent hover:border-accent hover:shadow-[0_0_12px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]"

export const INITIAL_VISIBLE = 24
export const VISIBLE_STEP = 60

export const formatOrderDate = (iso: string) =>
  new Date(iso).toLocaleString("ru-RU", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  })
