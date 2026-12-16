import { Clock } from "lucide-react"

import { formatOrderDate } from "@/components/cart/cart.constants"
import type { OrderRecord } from "@/components/cart/cart-context"
import type { MenuDish } from "@/data/menu"
import { useDictionary, useLocale } from "@/components/providers/locale-provider"

interface OrderHistoryViewProps {
  orders: OrderRecord[]
  dishById: Map<string, MenuDish>
  confirmClear: boolean
  onRepeat: (order: OrderRecord) => void
  onClear: () => void
}

export function OrderHistoryView({
  orders,
  dishById,
  confirmClear,
  onRepeat,
  onClear,
}: OrderHistoryViewProps) {
  const cart = useDictionary().cart
  const locale = useLocale()
  return (
    <div className="animate-fade-in flex-1 overflow-y-auto px-4 py-4 space-y-3">
      {orders.length === 0 ? (
        <div className="animate-fade-up flex flex-col items-center justify-center gap-3 py-14 text-center">
          <Clock className="w-10 h-10 text-white/45" strokeWidth={1.4} />
          <p className="text-sm text-white/45">{cart.noOrders}</p>
        </div>
      ) : (
        <>
          {orders.map((order, i) => (
            <div
              key={order.id}
              className="animate-fade-up rounded-card bg-bg/60 border border-border-soft/30 p-4"
              style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
            >
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <span className="text-xs text-white/45 font-display uppercase tracking-wider">
                  {formatOrderDate(order.createdAt, locale)}
                </span>
                <span className="font-display text-base whitespace-nowrap">
                  <span className="text-white">{order.total.toLocaleString("de-DE")}</span>{" "}
                  <span className="text-accent text-xs">VND</span>
                </span>
              </div>
              <ul className="space-y-1">
                {order.items.map((item, idx) => (
                  <li
                    key={`${order.id}-${idx}`}
                    className="flex items-baseline gap-2 text-sm"
                  >
                    <span className="text-white/45 truncate min-w-0">
                      {(item.dishId ? dishById.get(item.dishId)?.name : undefined) ?? item.name}
                    </span>
                    <span className="shrink-0 text-accent font-display whitespace-nowrap">
                      ×{item.quantity}
                    </span>
                    <span className="ml-auto shrink-0 font-display whitespace-nowrap text-white text-xs">
                      {(item.price * item.quantity).toLocaleString("de-DE")}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onRepeat(order)}
                className="mt-3 w-full py-2.5 rounded-full border border-accent/50 bg-accent/10 text-accent font-display uppercase tracking-wider text-xs transition-all duration-200 hover:bg-accent hover:text-black hover:shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_40%,transparent)] active:scale-[0.98]"
              >
                {cart.repeatOrder}
              </button>
            </div>
          ))}
          <button
            onClick={onClear}
            className={`w-full py-2.5 rounded-xl border text-xs font-display uppercase tracking-wider transition-colors duration-200 ${
              confirmClear
                ? "border-neon-red/60 bg-neon-red/10 text-neon-red"
                : "border-border-soft/50 text-white/45 hover:text-neon-red hover:border-neon-red/50"
            }`}
          >
            {confirmClear ? cart.confirmClear : cart.clearHistory}
          </button>
        </>
      )}
    </div>
  )
}
