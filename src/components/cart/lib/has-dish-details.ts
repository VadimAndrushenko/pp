import type { MenuDish } from "@/data/menu"

type DishDetails = Pick<MenuDish, "description" | "subtitle" | "base" | "composition">

/** Есть ли у блюда что показать в раскрывающемся блоке состава. */
export function hasDishDetails(dish: DishDetails): boolean {
  return Boolean(dish.description || dish.subtitle || dish.base || dish.composition)
}
