import { MapPin, MapPinned, User } from "lucide-react"

import { FIELD_CLS, LABEL_CLS } from "@/components/cart/cart.constants"
import type { CheckoutForm } from "@/components/cart/cart.types"
import { CHAT_CONTACTS } from "@/config/contact-methods"
import { useDictionary } from "@/components/providers/locale-provider"

interface CheckoutFormFieldsProps {
  form: CheckoutForm
  updateForm: (patch: Partial<CheckoutForm>) => void
  tgValid: boolean
  phoneValid: boolean
  mapNotice: boolean
  onToggleMapNotice: () => void
}

export function CheckoutFormFields({
  form,
  updateForm,
  tgValid,
  phoneValid,
  mapNotice,
  onToggleMapNotice,
}: CheckoutFormFieldsProps) {
  const cart = useDictionary().cart
  return (
    <>
      <div>
        <label htmlFor="checkout-name" className={LABEL_CLS}>
          {cart.name}
        </label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none" strokeWidth={2} />
          <input
            id="checkout-name"
            value={form.name}
            onChange={(e) => updateForm({ name: e.target.value })}
            placeholder={cart.namePlaceholder}
            autoComplete="name"
            className={`${FIELD_CLS} pl-10`}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="checkout-address" className={LABEL_CLS}>
            {cart.address}
          </label>
          <button
            type="button"
            onClick={onToggleMapNotice}
            className="flex items-center gap-1.5 mb-2 text-xs font-display uppercase tracking-wider text-accent hover:text-accent-hover transition-colors duration-150"
          >
            <MapPinned className="w-3.5 h-3.5" strokeWidth={2} />
            {cart.onMap}
          </button>
        </div>
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none" strokeWidth={2} />
          <input
            id="checkout-address"
            value={form.address}
            onChange={(e) => updateForm({ address: e.target.value })}
            placeholder={cart.addressPlaceholder}
            className={`${FIELD_CLS} pl-10`}
          />
        </div>
        {mapNotice && (
          <p className="mt-1.5 text-sm text-white/45 animate-fade-up">
            {cart.inDevelopment}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="checkout-comment" className={LABEL_CLS}>
          {cart.comment}
        </label>
        <textarea
          id="checkout-comment"
          value={form.comment}
          onChange={(e) => updateForm({ comment: e.target.value })}
          placeholder={cart.commentPlaceholder}
          rows={2}
          className={`${FIELD_CLS} resize-none`}
        />
      </div>

      <div>
        <span className={LABEL_CLS}>{cart.contactMethod}</span>
        <div className="grid grid-cols-3 gap-2">
          {CHAT_CONTACTS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => updateForm({ contact: id })}
              className={`flex flex-col items-center gap-2 py-4 rounded-xl border transition-all duration-200 ${
                form.contact === id
                  ? "bg-accent/10 border-accent text-accent shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_25%,transparent)]"
                  : "border-border-soft/50 text-white/65 hover:text-accent hover:border-accent"
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={1.8} />
              <span className="font-display uppercase tracking-wider text-sm">{label}</span>
            </button>
          ))}
        </div>
        <div>
          <p className={`${LABEL_CLS} mt-3 mb-1.5`}>
            {form.contact === "telegram" ? cart.telegramNick : cart.phoneNumber}
          </p>
          {form.contact === "telegram" ? (
            <>
              <input
                value={form.telegram}
                onChange={(e) => updateForm({ telegram: e.target.value.replace(/\s/g, "") })}
                placeholder="@username"
                autoCapitalize="off"
                spellCheck={false}
                className={FIELD_CLS}
              />
              {form.telegram.trim() !== "" && !tgValid && (
                <p className="mt-1.5 text-sm text-neon-red">
                  {cart.telegramError}
                </p>
              )}
            </>
          ) : (
            <>
              <input
                inputMode="tel"
                value={form.phone}
                onChange={(e) => updateForm({ phone: e.target.value.replace(/[^\d+]/g, "").slice(0, 15) })}
                placeholder="+84 912 345 678"
                className={FIELD_CLS}
              />
              {form.phone.trim() !== "" && !phoneValid ? (
                <p className="mt-1.5 text-sm text-neon-red">
                  {cart.phoneError}
                </p>
              ) : (
                <p className="mt-1.5 text-sm text-white/45">
                  {cart.phoneHint}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}
