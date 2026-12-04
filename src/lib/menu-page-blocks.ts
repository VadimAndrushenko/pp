import type { MenuData } from "@/data/menu"
import { HOOKAH_MENU } from "@/data/menu/hookah-placeholder"
import { DRINK_CATEGORY_ICONS, MENU_CATEGORY_ICONS } from "@/config/menu-ui"

export interface MenuBlock {
  title: string
  items: MenuData[]
  icon: (item: MenuData) => string
  priority?: (item: MenuData, index: number) => boolean
  href?: (item: MenuData) => string | undefined
}

/** Группирует меню с сервера/фолбэка в блоки для страницы /menu. */
export function buildMenuBlocks(menus: MenuData[]): MenuBlock[] {
  return [
    {
      title: "Основные разделы",
      items: menus.filter((item) => !item.group || item.group === "main"),
      icon: (item) => MENU_CATEGORY_ICONS[item.id] ?? "cloche",
      priority: (_, i) => i < 2,
    },
    {
      title: "Алкогольное меню",
      items: menus.filter((item) => item.group === "alcohol"),
      icon: (item) => DRINK_CATEGORY_ICONS[item.id] ?? "bottle",
      priority: (item) => item.id === "vodka",
    },
    {
      title: "Безалкогольное меню",
      items: menus.filter((item) => item.group === "non-alcohol"),
      icon: (item) => DRINK_CATEGORY_ICONS[item.id] ?? "cup-soda",
      priority: (item) => item.id === "coffee",
    },
    {
      title: "Кальянное меню",
      items: [HOOKAH_MENU],
      icon: () => "hookah",
      priority: () => true,
      href: (item) => (item.id === "hookah" ? "/hookah" : undefined),
    },
  ]
}
