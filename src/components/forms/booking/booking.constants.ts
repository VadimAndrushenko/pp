export const BOOKING_FIELD_CLS =
  "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-base text-white outline-none transition-all duration-300 placeholder:text-white/35 focus:border-accent focus:shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_25%,transparent)] [color-scheme:dark]"

export const BOOKING_LABEL_CLS =
  "mb-2 flex items-center gap-1.5 font-display text-xs font-medium uppercase tracking-widest text-white/70"

export const BOOKING_ZONES = [
  { value: "any", label: "Любая" },
  { value: "window", label: "У окна" },
  { value: "stage", label: "У сцены" },
  { value: "hall", label: "В зале" },
  { value: "terrace", label: "Терраса" },
] as const

export const BOOKING_OCCASIONS = [
  { value: "just-dinner", label: "Просто поужинать" },
  { value: "birthday", label: "День рождения" },
  { value: "date", label: "Свидание" },
  { value: "friends", label: "Друзья" },
  { value: "corporate", label: "Корпоратив" },
  { value: "event", label: "Событие" },
] as const

export const BOOKING_REQUIRED_FIELDS = [
  "guestName",
  "contact",
  "date",
  "time",
  "guestsCount",
] as const
