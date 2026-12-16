"use client"

import { useEffect, useState } from "react"

import { NotFoundContent } from "@/components/layout/not-found-content"
import { LocaleProvider } from "@/components/providers/locale-provider"
import { DEFAULT_LOCALE, getLocale, type Locale } from "@/i18n/config"

/**
 * Глобальная 404-страница статическая: язык определяем на клиенте
 * по адресу, чтобы не читать headers() на сервере и не делать маршрут динамическим.
 */
export function RootNotFoundContent() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE)

  useEffect(() => {
    const firstSegment = window.location.pathname.split("/").filter(Boolean)[0]
    // eslint-disable-next-line react-hooks/set-state-in-effect -- определение языка по URL после гидратации
    setLocale(getLocale(firstSegment))
  }, [])

  return (
    <LocaleProvider locale={locale}>
      <NotFoundContent />
    </LocaleProvider>
  )
}
