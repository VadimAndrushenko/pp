import { ChevronDown, Trash2 } from "lucide-react"

import { AddToCartControl } from "@/components/cart/add-to-cart-control"
import type { CartItem } from "@/components/cart/cart-context"
import { hasDishDetails } from "@/components/cart/lib/has-dish-details"
import { OutOfStockBadge } from "@/components/ui/out-of-stock"
import { getPrices } from "@/lib/pricing"
import { useDictionary } from "@/components/providers/locale-provider"

interface CartItemCardProps {
  item: CartItem
  expanded: boolean
  onToggle: () => void
  onRemove: () => void
  animationDelay: number
}

export function CartItemCard({
  item,
  expanded,
  onToggle,
  onRemove,
  animationDelay,
}: CartItemCardProps) {
  const dict = useDictionary()
  const cart = dict.cart
  const prices = getPrices(item.dish)
  const hasDetails = hasDishDetails(item.dish)

  return (
    <div
      className="animate-fade-up relative rounded-card bg-bg/60 border border-border-soft/30 p-4 hover:border-accent/40 transition-colors duration-300"
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <button
        onClick={onRemove}
        aria-label={`${cart.removeItem}: ${item.dish.name}`}
        className="absolute top-3 right-3 flex items-center justify-center w-7 h-7 rounded-full text-white/45 transition-all duration-200 hover:text-neon-red hover:bg-neon-red/10"
      >
        <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
      </button>
      <button
        type="button"
        onClick={hasDetails ? onToggle : undefined}
        disabled={!hasDetails}
        aria-expanded={hasDetails ? expanded : undefined}
        aria-label={hasDetails ? `${cart.detailsAbout} «${item.dish.name}»` : undefined}
        className={`w-full text-left pr-8 ${hasDetails ? "" : "cursor-default"}`}
      >
        <span className="flex items-start gap-2">
          <span
            className={`font-display uppercase tracking-wide text-sm leading-snug ${
              item.dish.outOfStock ? "text-white/45" : "text-white"
            }`}
          >
            {item.dish.name}
          </span>
          {hasDetails && (
            <ChevronDown
              className={`w-4 h-4 mt-0.5 shrink-0 text-accent transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
              strokeWidth={2.2}
            />
          )}
        </span>
        {item.dish.weight && (
          <span className="block text-xs text-accent font-display uppercase tracking-wider mt-0.5">
            {item.dish.weight}
          </span>
        )}
        {item.dish.badges && item.dish.badges.length > 0 && (
          <span className="flex flex-wrap items-center gap-1.5 mt-1.5">
            {item.dish.badges.map((b) => (
              <span
                key={b}
                className={`px-2 py-0.5 rounded-full text-[9px] font-display uppercase tracking-wider border ${
                  b.toLowerCase() === "без добавленного сахара"
                    ? "text-neon-blue border-neon-blue/50 bg-neon-blue/10"
                    : "text-success border-success/50 bg-success/10"
                }`}
              >
                {dict.badges[b] ?? b}
              </span>
            ))}
          </span>
        )}
        {item.dish.outOfStock && (
          <span className="block mt-1.5">
            <OutOfStockBadge className="w-fit px-3 py-1 text-[10px]" />
          </span>
        )}
      </button>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border-soft/20">
        <AddToCartControl dish={item.dish} variant="stepper" />
        <span className="flex flex-col items-end leading-tight">
          {prices.hasDiscount && (
            <span className="font-display text-xs text-white/45 line-through whitespace-nowrap">
              {(prices.original * item.quantity).toLocaleString("de-DE")} VND
            </span>
          )}
          <span className="font-display text-lg whitespace-nowrap">
            <span className="text-white">
              {(prices.final * item.quantity).toLocaleString("de-DE")}
            </span>{" "}
            <span className="text-accent text-sm">VND</span>
          </span>
        </span>
      </div>
      {hasDetails && expanded && (
        <div className="animate-fade-up mt-3 pt-3 border-t border-border-soft/20 space-y-2 text-sm leading-relaxed">
          {item.dish.description && (
            <p>
              <span className="font-display uppercase tracking-wider text-accent text-sm">
                {cart.description}{" "}
              </span>
              <span className="text-white/45 text-sm">{item.dish.description}</span>
            </p>
          )}
          {item.dish.subtitle && (
            <p>
              <span className="font-display uppercase tracking-wider text-accent text-sm">
                {cart.choice}{" "}
              </span>
              <span className="text-white/45 text-sm">{item.dish.subtitle}</span>
            </p>
          )}
          {item.dish.base && (
            <p>
              <span className="font-display uppercase tracking-wider text-accent text-sm">
                {cart.base}{" "}
              </span>
              <span className="text-white/45 text-sm">{item.dish.base}</span>
            </p>
          )}
          {item.dish.composition && (
            <p>
              <span className="font-display uppercase tracking-wider text-accent text-sm">
                {cart.composition}{" "}
              </span>
              <span className="text-white/45 text-sm">{item.dish.composition}</span>
            </p>
          )}
        </div>
      )}
    </div>
  )
}
