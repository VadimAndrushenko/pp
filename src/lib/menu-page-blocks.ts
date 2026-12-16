import type { MenuData } from "@/data/menu"
import { DRINK_CATEGORY_ICONS, MENU_CATEGORY_ICONS } from "@/config/menu-ui"

export interface MenuBlock {
  title: string
  items: MenuData[]
  icon: (item: MenuData) => string
  priority?: (item: MenuData, index: number) => boolean
  href?: (item: MenuData) => string | undefined
}

export interface MenuBlockLabels {
  main: string
  alcohol: string
  nonAlcohol: string
  hookah: string
  hookahCardSubtitle: string
}

/** Группирует меню из базы в блоки для страницы /menu. */
export function buildMenuBlocks(menus: MenuData[], labels: MenuBlockLabels): MenuBlock[] {
  const hookahMenu: MenuData = {
    id: "hookah",
    title: labels.hookah,
    subtitle: labels.hookahCardSubtitle,
    image: "/images/hookah/shisha.webp",
    sections: [],
  }

  return [
    {
      title: labels.main,
      items: menus.filter((item) => !item.group || item.group === "main"),
      icon: (item) => MENU_CATEGORY_ICONS[item.id] ?? "cloche",
      priority: (_, i) => i < 2,
    },
    {
      title: labels.alcohol,
      items: menus.filter((item) => item.group === "alcohol"),
      icon: (item) => DRINK_CATEGORY_ICONS[item.id] ?? "bottle",
      priority: (item) => item.id === "vodka",
    },
    {
      title: labels.nonAlcohol,
      items: menus.filter((item) => item.group === "non-alcohol"),
      icon: (item) => DRINK_CATEGORY_ICONS[item.id] ?? "cup-soda",
      priority: (item) => item.id === "coffee",
    },
    {
      title: labels.hookah,
      items: [hookahMenu],
      icon: () => "hookah",
      priority: () => true,
      href: (item) => (item.id === "hookah" ? "/hookah" : undefined),
    },
  ]
}
