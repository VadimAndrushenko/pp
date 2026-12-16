"use client"

import { memo } from "react"
import { ChevronDown } from "lucide-react"

import { AddToCartControl } from "@/components/cart/add-to-cart-control"
import { hasDishDetails } from "@/components/cart/lib/has-dish-details"
import { OutOfStockOverlay } from "@/components/ui/out-of-stock"
import type { MenuDish } from "@/data/menu"
import { getPrices } from "@/lib/pricing"
import { useDictionary } from "@/components/providers/locale-provider"

interface SearchResultCardProps {
  dish: MenuDish
  menuGroup: string
  sectionTitle: string
  expanded: boolean
  onToggle: () => void
}

export const SearchResultCard = memo(function SearchResultCard({
  dish,
  menuGroup,
  sectionTitle,
  expanded,
  onToggle,
}: SearchResultCardProps) {
  const dict = useDictionary()
  const cart = dict.cart
  const prices = getPrices(dish)
  const outOfStock = !!dish.outOfStock
  const hasDetails = hasDishDetails(dish)

  return (
    <div
      className={`relative rounded-card border border-border-soft/30 transition-colors duration-300 ${
        outOfStock ? "bg-black/55" : "bg-bg/60 hover:border-accent/50"
      }`}
    >
      {prices.hasDiscount && !outOfStock && (
        <span className="absolute -top-2.5 -left-2.5 z-20 -rotate-[8deg] flex items-center px-2 py-0.5 bg-gradient-to-r from-success to-[#57e389] shadow-[0_0_16px_rgba(62,207,110,0.6)] font-display text-[10px] font-bold uppercase tracking-wider text-black whitespace-nowrap">
          {cart.discount} {dish.discount}%
        </span>
      )}
      <div className="flex items-center gap-3 p-3.5">
        <button
          type="button"
          onClick={hasDetails ? onToggle : undefined}
          disabled={!hasDetails}
          aria-expanded={hasDetails ? expanded : undefined}
          aria-label={hasDetails ? `${cart.detailsAbout} «${dish.name}»` : undefined}
          className={`min-w-0 flex-1 text-left ${hasDetails ? "" : "cursor-default"}`}
        >
          <span className="flex items-start gap-2">
            <span
              className={`font-display uppercase tracking-wide text-sm leading-snug break-words ${
                outOfStock ? "text-white/45" : "text-white"
              }`}
            >
              {dish.name}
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
          <span className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="px-1.5 py-0.5 rounded-sm text-[9px] font-display uppercase tracking-wider bg-accent/15 text-accent border border-accent/30">
              {menuGroup}
            </span>
            <span className="text-xs text-white/45 truncate">{sectionTitle}</span>
            {dish.weight && (
              <span className="text-xs text-accent font-display uppercase tracking-wider">
                {dish.weight}
              </span>
            )}
          </span>
          <span className="flex flex-wrap items-center gap-1.5 mt-1.5">
            {dish.badges?.map((b) => (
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
        </button>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          {prices.hasDiscount && (
            <span className="font-display text-xs text-white/45 line-through whitespace-nowrap">
              {prices.original.toLocaleString("de-DE")} VND
            </span>
          )}
          <span className="font-display text-base whitespace-nowrap">
            <span className="text-white">{prices.final.toLocaleString("de-DE")}</span>{" "}
            <span className="text-accent text-xs">VND</span>
          </span>
          <div className="w-32 max-sm:w-28">
            {!outOfStock && <AddToCartControl dish={dish} compact />}
          </div>
        </div>
      </div>
      {hasDetails && expanded && (
        <div className="animate-fade-up px-3.5 pb-3.5 space-y-2 border-t border-border-soft/20 mt-3 pt-3 text-sm leading-relaxed">
          {dish.description && (
            <p>
              <span className="font-display uppercase tracking-wider text-accent text-xs">
                {cart.description}{" "}
              </span>
              <span className="text-white/45 text-sm">{dish.description}</span>
            </p>
          )}
          {dish.subtitle && (
            <p>
              <span className="font-display uppercase tracking-wider text-accent text-xs">
                {cart.choice}{" "}
              </span>
              <span className="text-white/45 text-sm">{dish.subtitle}</span>
            </p>
          )}
          {dish.base && (
            <p>
              <span className="font-display uppercase tracking-wider text-accent text-xs">
                {cart.base}{" "}
              </span>
              <span className="text-white/45 text-sm">{dish.base}</span>
            </p>
          )}
          {dish.composition && (
            <p>
              <span className="font-display uppercase tracking-wider text-accent text-xs">
                {cart.composition}{" "}
              </span>
              <span className="text-white/45 text-sm">{dish.composition}</span>
            </p>
          )}
        </div>
      )}
      {outOfStock && <OutOfStockOverlay />}
    </div>
  )
})
