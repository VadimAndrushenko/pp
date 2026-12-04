import { ArrowLeft, Check, Clock, Search, ShoppingBag, X } from "lucide-react"

import { ICON_BTN_CLS } from "@/components/cart/cart.constants"
import type { CartStep } from "@/components/cart/cart.types"

interface CartHeaderProps {
  historyOpen: boolean
  step: CartStep
  totalCount: number
  onClose: () => void
  onBackFromHistory: () => void
  onBackToCart: () => void
  onOpenHistory: () => void
  onOpenSearch: () => void
}

export function CartHeader({
  historyOpen,
  step,
  totalCount,
  onClose,
  onBackFromHistory,
  onBackToCart,
  onOpenHistory,
  onOpenSearch,
}: CartHeaderProps) {
  return (
    <div className="px-5 py-4 border-b border-border-soft/30">
      {historyOpen ? (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackFromHistory}
              aria-label="Назад к корзине"
              className={ICON_BTN_CLS}
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
            </button>
            <h2 className="font-display uppercase tracking-widest text-2xl font-bold text-white">
              Мои заказы
            </h2>
          </div>
          <button onClick={onClose} aria-label="Закрыть корзину" className={ICON_BTN_CLS}>
            <X className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      ) : step === "checkout" ? (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBackToCart} aria-label="Назад к корзине" className={ICON_BTN_CLS}>
              <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
            </button>
            <h2 className="font-display uppercase tracking-widest text-2xl font-bold text-white">
              Оформление
            </h2>
          </div>
          <button onClick={onClose} aria-label="Закрыть корзину" className={ICON_BTN_CLS}>
            <X className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      ) : step === "done" ? (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="animate-scale-pop flex items-center justify-center w-10 h-10 rounded-full bg-success/15 border border-success/50 shadow-[0_0_16px_rgba(62,207,110,0.35)]">
              <Check className="w-5 h-5 text-success" strokeWidth={2.4} />
            </span>
            <h2 className="font-display uppercase tracking-widest text-2xl font-bold text-white">
              Готово
            </h2>
          </div>
          <button onClick={onClose} aria-label="Закрыть корзину" className={ICON_BTN_CLS}>
            <X className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 max-sm:gap-2 min-w-0 flex-1">
            <span className="shrink-0 flex items-center justify-center w-10 h-10 max-sm:w-8 max-sm:h-8 rounded-full bg-accent/15 border border-accent/40">
              <ShoppingBag className="w-5 h-5 max-sm:w-4 max-sm:h-4 text-accent" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display uppercase tracking-widest text-xl max-sm:text-lg font-bold text-white truncate">
                Корзина
              </h2>
              {totalCount > 0 && (
                <p className="text-xs text-white/45 font-display uppercase tracking-wider truncate">
                  {totalCount} {totalCount === 1 ? "блюдо" : totalCount < 5 ? "блюда" : "блюд"}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 max-sm:gap-1.5 shrink-0">
            <button
              onClick={onOpenHistory}
              aria-label="Мои заказы"
              className="flex items-center justify-center gap-1.5 h-9 rounded-full border border-border-soft/50 text-white/65 transition-all duration-200 hover:text-accent hover:border-accent hover:shadow-[0_0_12px_color-mix(in_srgb,var(--color-accent)_35%,transparent)] px-3 max-sm:px-2 max-sm:gap-1"
            >
              <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
              <span className="font-display uppercase tracking-wider text-xs max-sm:text-[11px] whitespace-nowrap">
                Мои заказы
              </span>
            </button>
            <button
              onClick={onOpenSearch}
              aria-label="Поиск блюд"
              className="flex items-center justify-center w-9 h-9 max-sm:w-8 max-sm:h-8 rounded-full border border-border-soft/50 text-white/65 transition-all duration-200 hover:text-accent hover:border-accent hover:shadow-[0_0_12px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]"
            >
              <Search className="w-4 h-4" strokeWidth={2.2} />
            </button>
            <button
              onClick={onClose}
              aria-label="Закрыть корзину"
              className="flex items-center justify-center w-9 h-9 max-sm:w-8 max-sm:h-8 rounded-full border border-border-soft/50 text-white/65 transition-all duration-200 hover:text-accent hover:border-accent hover:rotate-90"
            >
              <X className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
