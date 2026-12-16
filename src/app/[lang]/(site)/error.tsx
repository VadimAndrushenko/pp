"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

const TEXTS = {
  ru: {
    title: "Не удалось загрузить страницу",
    description: "Попробуйте обновить страницу чуть позже.",
    retry: "Повторить",
  },
  en: {
    title: "Could not load the page",
    description: "Please try refreshing again in a moment.",
    retry: "Try again",
  },
} as const

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const pathname = usePathname()
  const locale = pathname.startsWith("/en") ? "en" : "ru"
  const text = TEXTS[locale]

  useEffect(() => {
    console.error("❌ Ошибка страницы:", error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <h1 className="font-display text-2xl uppercase tracking-wider sm:text-3xl">{text.title}</h1>
      <p className="mt-3 text-white/60">{text.description}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-accent px-6 py-3 font-display uppercase tracking-wider text-black transition-colors hover:bg-accent-hover"
      >
        {text.retry}
      </button>
    </div>
  )
}
