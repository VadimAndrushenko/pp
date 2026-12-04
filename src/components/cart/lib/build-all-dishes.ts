import type { MenuData } from "@/data/menu"
import type { AllDish } from "@/components/cart/cart.types"

export function buildAllDishes(menuData: MenuData[]): AllDish[] {
  return menuData.flatMap((menu) =>
    menu.sections.flatMap((section) =>
      section.dishes.map((dish) => ({
        key: `${menu.id}::${section.id}::${dish.name}`,
        dish,
        menuTitle: menu.title,
        sectionTitle: section.title,
        menuGroup:
          menu.group === "alcohol"
            ? "Алкогольное меню"
            : menu.group === "non-alcohol"
              ? "Безалкогольное меню"
              : "Основное меню",
      })),
    ),
  )
}
