import type { MenuData } from "@/data/menu"
import type { AllDish } from "@/components/cart/cart.types"

interface MenuGroupLabels {
  alcohol: string
  nonAlcohol: string
  main: string
}

export function buildAllDishes(menuData: MenuData[], labels: MenuGroupLabels): AllDish[] {
  return menuData.flatMap((menu) =>
    menu.sections.flatMap((section) =>
      section.dishes.map((dish) => ({
        key: dish.id,
        dish,
        menuTitle: menu.title,
        sectionTitle: section.title,
        menuGroup:
          menu.group === "alcohol"
            ? labels.alcohol
            : menu.group === "non-alcohol"
              ? labels.nonAlcohol
              : labels.main,
      })),
    ),
  )
}
