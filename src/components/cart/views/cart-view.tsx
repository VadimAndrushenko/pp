import { ShoppingBag } from "lucide-react"

import type { CartItem } from "@/components/cart/cart-context"
import { CartItemCard } from "./cart-item"
import { CartSummary } from "./cart-summary"
import { useDictionary } from "@/components/providers/locale-provider"

interface CartViewProps {
  items: CartItem[]
  expandedKey: string | null
  totalAmount: number
  onToggleItem: (key: string) => void
  onRemoveItem: (key: string) => void
  onCheckout: () => void
}

export function CartView({
  items,
  expandedKey,
  totalAmount,
  onToggleItem,
  onRemoveItem,
  onCheckout,
}: CartViewProps) {
  const cart = useDictionary().cart
  if (items.length === 0) {
    return (
      <div className="animate-fade-up flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="flex items-center justify-center w-20 h-20 rounded-full border border-dashed border-accent/50 bg-accent/5">
          <ShoppingBag className="w-9 h-9 text-accent/70" strokeWidth={1.4} />
        </div>
        <div>
          <h3 className="font-display uppercase tracking-widest text-lg text-white mb-1">
            {cart.empty}
          </h3>
          <p className="text-sm text-white/45">
            {cart.emptyHint}
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="animate-fade-in flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {items.map((item, i) => (
          <CartItemCard
            key={item.key}
            item={item}
            expanded={expandedKey === item.key}
            onToggle={() => onToggleItem(item.key)}
            onRemove={() => onRemoveItem(item.key)}
            animationDelay={Math.min(i, 8) * 45}
          />
        ))}
      </div>

      <CartSummary totalAmount={totalAmount} onCheckout={onCheckout} />
    </>
  )
}
