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

  for (const item of order.items) {
    const entry = allDishes.find((d) => d.dish.name === item.name)
    if (!entry) continue
    for (let i = 0; i < item.quantity; i++) {
      addItem(item.name, entry.dish)
      added++
    }
  }

  return added
}
