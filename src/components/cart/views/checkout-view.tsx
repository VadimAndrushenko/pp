import { CircleAlert } from "lucide-react"

import type { CartItem } from "@/components/cart/cart-context"
import type { CheckoutForm } from "@/components/cart/cart.types"
import { CHAT_CONTACTS } from "@/config/contact-methods"
import { CheckoutFormFields } from "./checkout/checkout-form-fields"
import { OrderSummary } from "./checkout/order-summary"

interface CheckoutViewProps {
  items: CartItem[]
  form: CheckoutForm
  updateForm: (patch: Partial<CheckoutForm>) => void
  tgValid: boolean
  phoneValid: boolean
  canSubmit: boolean
  sending: boolean
  sendError: boolean
  mapNotice: boolean
  onToggleMapNotice: () => void
  deliveryFee: number
  grandTotal: number
  freeDelivery: boolean
  onSubmit: () => void
}

export function CheckoutView({
  items,
  form,
  updateForm,
  tgValid,
  phoneValid,
  canSubmit,
  sending,
  sendError,
  mapNotice,
  onToggleMapNotice,
  deliveryFee,
  grandTotal,
  freeDelivery,
  onSubmit,
}: CheckoutViewProps) {
  return (
    <>
      <div className="animate-fade-in flex-1 overflow-y-auto px-5 py-5 space-y-4">
        <CheckoutFormFields
          form={form}
          updateForm={updateForm}
          tgValid={tgValid}
          phoneValid={phoneValid}
          mapNotice={mapNotice}
          onToggleMapNotice={onToggleMapNotice}
        />

        <OrderSummary
          items={items}
          deliveryFee={deliveryFee}
          grandTotal={grandTotal}
          freeDelivery={freeDelivery}
        />

        <div className="flex items-start gap-3.5 rounded-2xl border-2 border-accent/60 bg-accent/10 px-5 py-5 shadow-[0_0_28px_color-mix(in_srgb,var(--color-accent)_25%,transparent)]">
          <span className="flex shrink-0 items-center justify-center w-11 h-11 rounded-full bg-accent text-black shadow-[0_0_18px_color-mix(in_srgb,var(--color-accent)_55%,transparent)]">
            <CircleAlert className="w-7 h-7" strokeWidth={2.2} />
          </span>
          <div>
            <p className="font-display uppercase tracking-widest text-sm font-bold text-accent mb-1.5">
              Важно!
            </p>
            <p className="text-base text-white leading-relaxed">
              Наличие блюд, итоговую стоимость и точное время доставки менеджер
              подтвердит после получения заказа.
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 py-4 border-t border-border-soft/30 bg-bg/40">
        {sendError && (
          <p className="mb-3 rounded-xl border border-neon-red/50 bg-neon-red/10 px-4 py-3 text-sm text-neon-red">
            Не удалось отправить заказ в Telegram. Попробуйте ещё раз.
          </p>
        )}
        <button
          disabled={!canSubmit || sending}
          onClick={onSubmit}
          className={`w-full py-3.5 rounded-full bg-gradient-to-r from-accent to-accent-hover font-display uppercase tracking-widest font-bold text-black text-sm transition-all duration-300 active:scale-[0.98] ${
            canSubmit && !sending
              ? "hover:scale-[1.02] hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-accent)_55%,transparent)]"
              : "opacity-40 cursor-not-allowed"
          }`}
        >
          {sending ? "Отправляем..." : "Отправить заказ"}
        </button>
        <p className="text-center text-xs text-white/45 mt-2.5">
          Заказ будет отправлен оператору в {CHAT_CONTACTS.find((c) => c.id === form.contact)?.label}
        </p>
      </div>
    </>
  )
}
