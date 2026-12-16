import { Truck } from "lucide-react"

import { FREE_DELIVERY_FROM, getDelivery } from "@/lib/delivery"
import { useDictionary } from "@/components/providers/locale-provider"

interface CartSummaryProps {
  totalAmount: number
  onCheckout: () => void
}

export function CartSummary({ totalAmount, onCheckout }: CartSummaryProps) {
  const cart = useDictionary().cart
  const { free, remaining } = getDelivery(totalAmount)
  const formattedTotal = totalAmount.toLocaleString("de-DE")

  return (
    <div className="px-5 py-4 border-t border-border-soft/30 bg-bg/40">
      <div className="flex items-center justify-between">
        <span className="font-display uppercase tracking-widest text-sm text-white/65">
          {cart.total}
        </span>
        <span className="font-display text-2xl font-bold whitespace-nowrap">
          <span className="text-white">{formattedTotal}</span>{" "}
          <span className="text-accent text-lg">VND</span>
        </span>
      </div>
      <div
        className={`flex items-center gap-2.5 mt-2.5 rounded-xl border px-3.5 py-2.5 ${
          free
            ? "border-success/60 bg-success/10 shadow-[0_0_16px_rgba(62,207,110,0.3)]"
            : "border-accent/50 bg-accent/10 shadow-[0_0_16px_color-mix(in_srgb,var(--color-accent)_30%,transparent)]"
        }`}
      >
        <Truck
          className={`w-4 h-4 shrink-0 ${free ? "text-success" : "text-accent"}`}
          strokeWidth={2.2}
        />
        {free ? (
          <span className="text-xs font-display uppercase tracking-wider text-success leading-snug">
            {cart.freeDeliveryFrom.replace("{amount}", FREE_DELIVERY_FROM.toLocaleString("de-DE"))}
          </span>
        ) : (
          <span className="text-xs font-display uppercase tracking-wider text-accent leading-snug">
            {cart.freeDeliveryRemaining.replace("{amount}", remaining.toLocaleString("de-DE"))}
          </span>
        )}
      </div>
      <button
        onClick={onCheckout}
        className="w-full py-3.5 mt-3 rounded-full bg-gradient-to-r from-accent to-accent-hover font-display uppercase tracking-widest font-bold text-black text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-accent)_55%,transparent)] active:scale-[0.98]"
      >
        {cart.checkout}
      </button>
      <p className="text-center text-xs text-white/45 mt-2.5">
        {cart.payOnSite}
      </p>
    </div>
  )
}
