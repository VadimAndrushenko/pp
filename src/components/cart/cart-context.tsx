"use client"

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react"
import type { MenuData, MenuDish } from "@/data/menu"
import { getPrices } from "@/lib/pricing"

interface DishIndexes {
  byId: Map<string, MenuDish>
  byName: Map<string, MenuDish>
}

function buildDishIndexes(menuData: MenuData[]): DishIndexes {
  const byId = new Map<string, MenuDish>()
  const byName = new Map<string, MenuDish>()
  for (const menu of menuData) {
    for (const section of menu.sections) {
      for (const dish of section.dishes) {
        byId.set(dish.id, dish)
        byName.set(dish.name, dish)
      }
    }
  }
  return { byId, byName }
}

function resolveDishId(
  indexes: DishIndexes,
  legacyDishNames: Record<string, string> | undefined,
  candidates: { id?: string; key?: string; name?: string },
): string | undefined {
  for (const id of [candidates.id, candidates.key]) {
    if (id && indexes.byId.has(id)) return id
  }
  for (const name of [candidates.name, candidates.key]) {
    if (!name) continue
    const localDish = indexes.byName.get(name)
    if (localDish) return localDish.id
    const legacyId = legacyDishNames?.[name]
    if (legacyId && indexes.byId.has(legacyId)) return legacyId
  }
  return undefined
}

export interface CartItem {
  key: string
  dish: MenuDish
  quantity: number
}

export interface OrderHistoryItem {
  dishId?: string
  name: string
  quantity: number
  price: number
}

export interface OrderRecord {
  id: string
  createdAt: string
  items: OrderHistoryItem[]
  total: number
}

const ORDERS_STORAGE_KEY = "pp-orders"

interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: "add"; key: string; dish: MenuDish }
  | { type: "increment"; key: string }
  | { type: "decrement"; key: string }
  | { type: "remove"; key: string }
  | { type: "clear" }
  | { type: "hydrate"; items: CartItem[] }

const STORAGE_KEY = "pp-cart"

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      // блюдо, отмеченное «временно отсутствует», в корзину не попадает
      if (action.dish.outOfStock) return state
      const existing = state.items.find((item) => item.key === action.key)
      if (existing) {
        if (existing.dish.outOfStock) return state
        return {
          items: state.items.map((item) =>
            item.key === action.key ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        }
      }
      return { items: [...state.items, { key: action.key, dish: action.dish, quantity: 1 }] }
    }
    case "increment": {
      const target = state.items.find((item) => item.key === action.key)
      if (!target || target.dish.outOfStock) return state
      return {
        items: state.items.map((item) =>
          item.key === action.key ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      }
    }
    case "decrement":
      return {
        items: state.items
          .map((item) =>
            item.key === action.key ? { ...item, quantity: item.quantity - 1 } : item,
          )
          .filter((item) => item.quantity > 0),
      }
    case "remove":
      return { items: state.items.filter((item) => item.key !== action.key) }
    case "clear":
      return { items: [] }
    case "hydrate":
      return { items: action.items }
    default:
      return state
  }
}

export function parsePrice(price: string): number {
  const digits = price.match(/\d/g)
  return digits ? parseInt(digits.join(""), 10) : 0
}

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  totalCount: number
  totalAmount: number
  orders: OrderRecord[]
  menuData: MenuData[]
  openCart: () => void
  closeCart: () => void
  addItem: (key: string, dish: MenuDish) => void
  increment: (key: string) => void
  decrement: (key: string) => void
  removeItem: (key: string) => void
  clearCart: () => void
  addOrder: (record: Omit<OrderRecord, "id" | "createdAt">) => void
  clearOrders: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({
  children,
  menuData,
  legacyDishNames,
}: {
  children: React.ReactNode
  menuData: MenuData[]
  legacyDishNames?: Record<string, string>
}) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  const [isOpen, setIsOpen] = useState(false)
  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const indexes = buildDishIndexes(menuData)
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[]
        if (Array.isArray(parsed)) {
          const mergedById = new Map<string, CartItem>()
          const unresolved: CartItem[] = []
          for (const item of parsed) {
            const dishId = resolveDishId(indexes, legacyDishNames, {
              id: item.dish?.id,
              key: item.key,
              name: item.dish?.name,
            })
            const fresh = dishId ? indexes.byId.get(dishId) : undefined
            if (!fresh) {
              unresolved.push(item)
              continue
            }
            const existing = mergedById.get(fresh.id)
            mergedById.set(
              fresh.id,
              existing
                ? { ...existing, quantity: existing.quantity + item.quantity }
                : { ...item, key: fresh.id, dish: fresh },
            )
          }
          dispatch({ type: "hydrate", items: [...mergedById.values(), ...unresolved] })
        }
      }
      const ordersRaw = window.localStorage.getItem(ORDERS_STORAGE_KEY)
      if (ordersRaw) {
        const parsedOrders = JSON.parse(ordersRaw) as OrderRecord[]
        if (Array.isArray(parsedOrders)) {
          const normalized = parsedOrders.map((order) => ({
            ...order,
            items: order.items.map((item) => {
              const dishId = resolveDishId(indexes, legacyDishNames, {
                id: item.dishId,
                name: item.name,
              })
              return dishId ? { ...item, dishId } : item
            }),
          }))
          // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
          setOrders(normalized)
        }
      }
    } catch {
      // ignore corrupted storage
    }
     
    setHydrated(true)
  }, [menuData, legacyDishNames])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      // storage full or unavailable
    }
  }, [state.items, hydrated])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
    } catch {
      // storage full or unavailable
    }
  }, [orders, hydrated])

  const value = useMemo<CartContextValue>(() => {
    const totalCount = state.items.reduce((acc, item) => acc + item.quantity, 0)
    const totalAmount = state.items.reduce(
      (acc, item) => acc + getPrices(item.dish).final * item.quantity,
      0,
    )
    return {
      items: state.items,
      isOpen,
      totalCount,
      totalAmount,
      orders,
      menuData,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (key, dish) => dispatch({ type: "add", key, dish }),
      increment: (key) => dispatch({ type: "increment", key }),
      decrement: (key) => dispatch({ type: "decrement", key }),
      removeItem: (key) => dispatch({ type: "remove", key }),
      clearCart: () => dispatch({ type: "clear" }),
      addOrder: (record) =>
        setOrders((prev) => {
          // одинаковые заказы повторно не записываем
          const signature = JSON.stringify({ items: record.items, total: record.total })
          if (prev.some((o) => JSON.stringify({ items: o.items, total: o.total }) === signature)) {
            return prev
          }
          return [
            {
              ...record,
              id:
                typeof crypto !== "undefined" && "randomUUID" in crypto
                  ? crypto.randomUUID()
                  : `order-${Date.now()}`,
              createdAt: new Date().toISOString(),
            },
            ...prev,
          ]
        }),
      clearOrders: () => setOrders([]),
    }
  }, [state.items, isOpen, orders, menuData])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider")
  }
  return ctx
}