import type { MenuData } from "@/data/menu"
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config"
import { getMenuCategories } from "@/lib/payload/menu"
import { transformMenuCategories } from "@/lib/transformData/menuTransform"

/** Меню из Payload, уже сгруппированное и отсортированное для сайта. */
export async function getMenus(locale: Locale): Promise<MenuData[]> {
  return transformMenuCategories(await getMenuCategories(locale))
}

/**
 * Названия блюд из основной (русской) локали → стабильные ID.
 * Нужна для переноса старых корзины и истории заказов,
 * сохранённых до появления ID блюд, при открытии английской версии.
 */
export async function getLegacyDishNames(): Promise<Record<string, string>> {
  const menus = await getMenus(DEFAULT_LOCALE)
  const names: Record<string, string> = {}
  for (const menu of menus) {
    for (const section of menu.sections) {
      for (const dish of section.dishes) {
        if (dish.name && !names[dish.name]) {
          names[dish.name] = dish.id
        }
      }
    }
  }
  return names
}

export async function getMenuBySlug(locale: Locale, slug: string): Promise<MenuData | null> {
  const menus = await getMenus(locale)
  return menus.find((menu) => menu.id === slug) ?? null
}
