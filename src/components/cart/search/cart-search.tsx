"use client"

import { ArrowLeft, Search, X } from "lucide-react"

import { BADGE_FILTERS, VISIBLE_STEP } from "@/components/cart/cart.constants"
import type { AllDish } from "@/components/cart/cart.types"
import { useDishSearch } from "@/components/cart/hooks/use-dish-search"
import { SearchResultCard } from "./search-result-card"
import { useDictionary } from "@/components/providers/locale-provider"

interface CartSearchProps {
  dishes: AllDish[]
  onBack: () => void
}

export function CartSearch({ dishes, onBack }: CartSearchProps) {
  const dict = useDictionary()
  const cart = dict.cart
  const {
    query,
    setQuery,
    badge,
    setBadge,
    expandedKey,
    toggleExpanded,
    results,
    shown,
    visibleCount,
    showMore,
  } = useDishSearch(dishes)

  return (
    <>
      <div className="px-5 py-4 border-b border-border-soft/30 space-y-3">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            aria-label={cart.search.exit}
            className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border border-border-soft/50 text-white/65 transition-all duration-200 hover:text-accent hover:border-accent hover:shadow-[0_0_12px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
          </button>
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" strokeWidth={2.2} />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={cart.search.placeholder}
              className="w-full py-2.5 pl-10 pr-10 rounded-full bg-bg/70 border border-accent/40 text-sm text-white placeholder:text-white/45 outline-none transition-all duration-300 focus:border-accent focus:shadow-[0_0_16px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label={cart.search.clear}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 rounded-full text-white/45 hover:text-accent transition-colors"
              >
                <X className="w-3.5 h-3.5" strokeWidth={2.4} />
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {BADGE_FILTERS.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setBadge(filter.value)}
              className={`shrink-0 px-3 py-1.5 rounded-full font-display uppercase tracking-wider text-xs border transition-all duration-200 ${
                badge === filter.value
                  ? "bg-accent border-accent text-black shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_50%,transparent)]"
                  : "border-border-soft/50 text-white/65 hover:text-accent hover:border-accent"
              }`}
            >
              {dict.badgeFilters[filter.key]}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {results.length === 0 ? (
          <div className="animate-fade-up flex flex-col items-center justify-center gap-3 py-14 text-center">
            <Search className="w-10 h-10 text-white/45" strokeWidth={1.4} />
            <p className="text-sm text-white/45">
              {cart.search.empty}
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            <p className="text-xs text-white/45 font-display uppercase tracking-wider px-1">
              {cart.search.found} {results.length}
            </p>
            {shown.map(({ key, dish, menuGroup, sectionTitle }, i) => (
              <div
                key={key}
                className="animate-fade-up"
                style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
              >
                <SearchResultCard
                  dish={dish}
                  menuGroup={menuGroup}
                  sectionTitle={sectionTitle}
                  expanded={expandedKey === key}
                  onToggle={() => toggleExpanded(key)}
                />
              </div>
            ))}
            {visibleCount < results.length && (
              <button
                onClick={showMore}
                className="w-full py-3 rounded-full border border-accent/50 bg-accent/10 text-accent font-display uppercase tracking-wider text-xs transition-all duration-200 hover:bg-accent hover:text-black hover:shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_40%,transparent)] active:scale-[0.98] animate-fade-in"
              >
                {cart.search.showMore} {Math.min(results.length - visibleCount, VISIBLE_STEP)}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )
}
