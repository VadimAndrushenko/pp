import type { MenuDish } from "@/data/menu"
import type { OrderRecord } from "@/components/cart/cart-context"
import type { AllDish } from "@/components/cart/cart.types"

/** Добавляет в корзину все позиции прошлого заказа. Возвращает число добавленных блюд. */
export function repeatOrder(
  order: OrderRecord,
  allDishes: AllDish[],
  addItem: (key: string, dish: MenuDish) => void,
): number {
  let added = 0
  const byId = new Map(allDishes.map((entry) => [entry.dish.id, entry]))
  const byName = new Map(allDishes.map((entry) => [entry.dish.name, entry]))

  for (const item of order.items) {
    const entry = (item.dishId ? byId.get(item.dishId) : undefined) ?? byName.get(item.name)
    if (!entry) continue
    for (let i = 0; i < item.quantity; i++) {
      addItem(entry.dish.id, entry.dish)
      added++
    }
  }

  return added
}
