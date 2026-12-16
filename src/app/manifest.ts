import type { MetadataRoute } from "next"

import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo/config"
import { DEFAULT_LOCALE } from "@/i18n/config"
import { getDictionary } from "@/i18n/get-dictionary"

/**
 * Статический PWA-манифест на языке по умолчанию.
 * Локализованные страницы задают язык через <html lang>, а манифест
 * генерируется один раз на этапе сборки.
 */
export default function manifest(): MetadataRoute.Manifest {
  const dict = getDictionary(DEFAULT_LOCALE)
  const name = `${SITE_NAME} — ${dict.seo.restaurantSuffix}`

  return {
    name,
    short_name: SITE_NAME,
    description: dict.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#FF6A00",
    lang: DEFAULT_LOCALE,
    dir: "ltr",
    categories: ["food", "lifestyle"],
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
    screenshots: [
      {
        src: DEFAULT_OG_IMAGE,
        sizes: "1200x630",
        type: "image/jpeg",
        form_factor: "wide",
        label: name,
      },
    ],
  }
}
