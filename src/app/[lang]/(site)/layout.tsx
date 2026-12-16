import type { Metadata } from "next"
import { Oswald, Montserrat } from "next/font/google"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CartProvider } from "@/components/cart/cart-context"
import { SiteLinksProvider } from "@/components/providers/site-links-provider"
import { LocaleProvider } from "@/components/providers/locale-provider"
import { CartButton } from "@/components/cart/cart-button"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { getSiteSettings } from "@/lib/data/settings"
import { getHomeContentData } from "@/lib/data/homeContent"
import { getLegacyDishNames, getMenus } from "@/lib/data/menu"
import { RestaurantStructuredData, WebSiteStructuredData } from "@/components/seo/StructuredData"
import { DEFAULT_APPLE_ICON, DEFAULT_FAVICON, DEFAULT_OG_IMAGE, siteUrl } from "@/lib/seo/config"
import { getDictionary } from "@/i18n/get-dictionary"
import { DEFAULT_LOCALE, OG_LOCALE, getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"
import { localeStaticParams } from "@/lib/routing/site-routes"
import "../../globals.css"

export const dynamic = "force-static"
export const revalidate = 5400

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

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = getLocale(lang)
  const dict = getDictionary(locale)
  const [{ site }, home] = await Promise.all([getSiteSettings(locale), getHomeContentData(locale)])

  const description = site.description || dict.seo.description
  const title = `${site.name} — ${dict.seo.restaurantSuffix}`

  const ogImage = home.seo.seoImageUrl || DEFAULT_OG_IMAGE
  const ogImageAlt = home.seo.seoImageAlt || dict.seo.siteName
  const favicon = home.seo.seoFaviconUrl || DEFAULT_FAVICON

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    icons: {
      icon: [{ url: favicon, type: "image/png" }],
      apple: [{ url: DEFAULT_APPLE_ICON, type: "image/png", sizes: "180x180" }],
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: withLocale("/", locale),
      siteName: dict.seo.siteName,
      locale: OG_LOCALE[locale],
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: string }>
}>) {
  const { lang } = await params
  const locale = getLocale(lang)
  const { site, links, workingHours } = await getSiteSettings(locale)
  const [menuData, legacyDishNames] = await Promise.all([
    getMenus(locale),
    locale === DEFAULT_LOCALE ? Promise.resolve(undefined) : getLegacyDishNames(),
  ])
  const dict = getDictionary(locale)

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${oswald.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-bg text-white font-body antialiased">
        <LocaleProvider locale={locale}>
          <WebSiteStructuredData locale={locale} />
          <RestaurantStructuredData site={site} links={links} workingHours={workingHours} locale={locale} />
          <SiteLinksProvider links={links}>
            <CartProvider menuData={menuData} legacyDishNames={legacyDishNames}>
              <Header workingHours={workingHours} workingHoursLabel={dict.common.workingDaily} />
              <main className="container flex-1 py-4">{children}</main>
              <Footer site={site} links={links} workingHours={workingHours} locale={locale} />
              <CartButton />
              <CartDrawer />
            </CartProvider>
          </SiteLinksProvider>
        </LocaleProvider>
      </body>
    </html>
  )
}
