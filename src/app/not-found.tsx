import type { Metadata } from "next"
import { Oswald, Montserrat } from "next/font/google"
import { RootNotFoundContent } from "@/components/layout/root-not-found-content"
import { DEFAULT_APPLE_ICON, DEFAULT_FAVICON } from "@/lib/seo/config"
import { getHomeContentData } from "@/lib/data/homeContent"
import { DEFAULT_LOCALE, getLocale } from "@/i18n/config"
import { getDictionary } from "@/i18n/get-dictionary"
import "./globals.css"

export const dynamic = "force-static"

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  display: "swap",
})

const montserrat = Montserrat({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  // Та же иконка вкладки, что и на остальном сайте.
  const home = await getHomeContentData()
  const favicon = home.seo.seoFaviconUrl || DEFAULT_FAVICON
  const dict = getDictionary(getLocale(DEFAULT_LOCALE))

  return {
    title: "404",
    description: dict.notFound.description,
    robots: { index: false, follow: true },
    icons: {
      icon: [{ url: favicon, type: "image/png" }],
      apple: [{ url: DEFAULT_APPLE_ICON, type: "image/png", sizes: "180x180" }],
    },
  }
}

export default function NotFound() {
  return (
    <div
      className={`${oswald.variable} ${montserrat.variable} flex max-h-screen flex-col items-center justify-center bg-bg px-4 text-center font-body text-white antialiased`}
    >
      <RootNotFoundContent />
    </div>
  )
}
