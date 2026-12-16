"use client"

import { createContext, useContext } from "react"

import { DEFAULT_LOCALE, getLocale, type Locale } from "@/i18n/config"
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary"
import { getContent, type ContentDictionary } from "@/i18n/content/get-content"

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE)

export function LocaleProvider({
  locale,
  children,
}: {
  locale: string
  children: React.ReactNode
}) {
  const value = getLocale(locale)

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): Locale {
  return useContext(LocaleContext)
}

export function useDictionary(): Dictionary {
  return getDictionary(useLocale())
}

export function useContent(): ContentDictionary {
  return getContent(useLocale())
}
