import type { CartItem } from "@/components/cart/cart-context"
import { OutOfStockBadge } from "@/components/ui/out-of-stock"
import { DELIVERY_ETA, FREE_DELIVERY_FROM } from "@/lib/delivery"
import { getPrices } from "@/lib/pricing"

interface OrderSummaryProps {
  items: CartItem[]
  deliveryFee: number
  grandTotal: number
  freeDelivery: boolean
}

export function OrderSummary({
  items,
  deliveryFee,
  grandTotal,
  freeDelivery,
}: OrderSummaryProps) {
  return (
    <div className="rounded-xl border border-border-soft/40 bg-bg/40 p-4">
      <p className="font-display uppercase tracking-widest text-sm text-white/65 mb-3">
        Состав заказа
      </p>
      <ul className="space-y-2">
        {items.map((item) => {
          const prices = getPrices(item.dish)
          return (
            <li key={item.key} className="space-y-1.5">
              <div className="flex items-baseline gap-2 text-base">
                <span className="truncate min-w-0 text-white/45">
                  {item.dish.name}
                </span>
                <span className="shrink-0 text-accent font-display whitespace-nowrap">
                  ×{item.quantity}
                </span>
                <span className="font-display whitespace-nowrap shrink-0 ml-auto">
                  <span className="text-white">
                    {(prices.final * item.quantity).toLocaleString("de-DE")}
                  </span>{" "}
                  <span className="text-accent text-sm">VND</span>
                </span>
              </div>
              {item.dish.outOfStock && (
                <OutOfStockBadge className="w-fit px-3 py-1 text-[10px]" />
              )}
            </li>
          )
        })}
      </ul>
      <div className="mt-4 pt-4 border-t border-border-soft/30 space-y-2">
        <div className="flex justify-between text-base">
          <span className="text-white/45">Доставка</span>
          {freeDelivery ? (
            <span className="font-display text-success">Бесплатно</span>
          ) : (
            <span className="font-display whitespace-nowrap">
              <span className="text-white">{deliveryFee.toLocaleString("de-DE")}</span>{" "}
              <span className="text-accent text-sm">VND</span>
            </span>
          )}
        </div>
        <div className="flex justify-between text-base">
          <span className="text-white/45">Время доставки</span>
          <span className="font-display text-white/65 whitespace-nowrap">
            ~{DELIVERY_ETA}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="font-display uppercase tracking-widest text-base text-white/65">
            Итого
          </span>
          <span className="font-display text-2xl font-bold whitespace-nowrap">
            <span className="text-white">{grandTotal.toLocaleString("de-DE")}</span>{" "}
            <span className="text-accent text-base">VND</span>
          </span>
        </div>
        {!freeDelivery && (
          <p className="text-xs text-white/45 leading-relaxed">
            При заказе от {FREE_DELIVERY_FROM.toLocaleString("de-DE")} VND доставка за
            наш счёт
          </p>
        )}
      </div>
    </div>
  )
}
