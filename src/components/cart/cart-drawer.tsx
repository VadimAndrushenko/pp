"use client"

import { useMemo, useState } from "react"

import { useCart, type OrderRecord } from "@/components/cart/cart-context"
import { buildAllDishes } from "@/components/cart/lib/build-all-dishes"
import { repeatOrder } from "@/components/cart/lib/repeat-order"
import { useCheckoutForm } from "@/components/cart/hooks/use-checkout-form"
import { useOrderSubmit } from "@/components/cart/hooks/use-order-submit"
import { CartHeader } from "@/components/cart/cart-header"
import { CartSearch } from "@/components/cart/search/cart-search"
import { CartView } from "@/components/cart/views/cart-view"
import { CheckoutView } from "@/components/cart/views/checkout-view"
import { OrderHistoryView } from "@/components/cart/views/order-history-view"
import { OrderSuccessView } from "@/components/cart/views/order-success-view"
import type { CartStep } from "@/components/cart/cart.types"
import { getDelivery } from "@/lib/delivery"
import { useDictionary } from "@/components/providers/locale-provider"

export function CartDrawer() {
  const dict = useDictionary()
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    clearCart,
    totalCount,
    totalAmount,
    addOrder,
    orders,
    clearOrders,
    addItem,
    menuData,
  } = useCart()

  const allDishes = useMemo(() => buildAllDishes(menuData, dict.cart.menuGroups), [menuData, dict.cart.menuGroups])
  const dishById = useMemo(
    () => new Map(allDishes.map(({ dish }) => [dish.id, dish])),
    [allDishes],
  )
  const { form, updateForm, tgValid, phoneValid, contactHandle, canSubmit } = useCheckoutForm()

  const [searchOpen, setSearchOpen] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [expandedKey, setExpandedKey] = useState<string | null>(null)
  const [step, setStep] = useState<CartStep>("cart")
  const [mapNotice, setMapNotice] = useState(false)

  const [lastOpen, setLastOpen] = useState(isOpen)
  const [face, setFace] = useState(0)
  if (lastOpen !== isOpen) {
    setLastOpen(isOpen)
    if (isOpen) setFace((f) => f + 1)
  }

  const { free: freeDelivery, fee: deliveryFee } = getDelivery(totalAmount)
  const grandTotal = totalAmount + deliveryFee

  const { sending, sendError, submit } = useOrderSubmit({
    items,
    form,
    contactHandle,
    deliveryFee,
    grandTotal,
    canSubmit: canSubmit && step === "checkout",
    onSuccess: (orderItems, total) => {
      addOrder({ items: orderItems, total })
      setStep("done")
      clearCart()
    },
  })

  const handleClose = () => {
    closeCart()
    setExpandedKey(null)
    // поиск, история и шаг оформления сохраняются между открытиями корзины;
    // полный сброс — только после оформленного заказа
    if (step === "done") {
      setSearchOpen(false)
      setMapNotice(false)
      setHistoryOpen(false)
      setStep("cart")
    }
  }

  const handleRepeatOrder = (order: OrderRecord) => {
    if (repeatOrder(order, allDishes, addItem) > 0) {
      setHistoryOpen(false)
      setConfirmClear(false)
      setExpandedKey(null)
    }
  }

  const handleClearHistory = () => {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    clearOrders()
    setConfirmClear(false)
  }

  return (
    <div
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={`fixed inset-0 z-[80] ${isOpen ? "" : "pointer-events-none"}`}
    >
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ease-out ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        id="cart-drawer"
        data-open={isOpen}
        className={`fixed top-0 right-0 bottom-0 z-[65] flex flex-col w-full max-w-[516px] max-sm:max-w-full bg-surface border-l border-border-soft/40 shadow-[0_0_60px_rgba(0,0,0,0.7)] overscroll-contain transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div key={face} className="flex min-h-0 flex-1 flex-col">
          {searchOpen ? (
            <CartSearch dishes={allDishes} onBack={() => setSearchOpen(false)} />
          ) : (
            <>
              <CartHeader
                historyOpen={historyOpen}
                step={step}
                totalCount={totalCount}
                onClose={handleClose}
                onBackFromHistory={() => {
                  setHistoryOpen(false)
                  setConfirmClear(false)
                }}
                onBackToCart={() => setStep("cart")}
                onOpenHistory={() => {
                  setHistoryOpen(true)
                  setSearchOpen(false)
                }}
                onOpenSearch={() => setSearchOpen(true)}
              />

              {historyOpen ? (
                <OrderHistoryView
                  orders={orders}
                  dishById={dishById}
                  confirmClear={confirmClear}
                  onRepeat={handleRepeatOrder}
                  onClear={handleClearHistory}
                />
              ) : step === "done" ? (
                <OrderSuccessView
                  contact={form.contact}
                  onSelectContact={(contact) => updateForm({ contact })}
                  onClose={handleClose}
                />
              ) : step === "checkout" ? (
                <CheckoutView
                  items={items}
                  form={form}
                  updateForm={updateForm}
                  tgValid={tgValid}
                  phoneValid={phoneValid}
                  canSubmit={canSubmit}
                  sending={sending}
                  sendError={sendError}
                  mapNotice={mapNotice}
                  onToggleMapNotice={() => setMapNotice((v) => !v)}
                  deliveryFee={deliveryFee}
                  grandTotal={grandTotal}
                  freeDelivery={freeDelivery}
                  onSubmit={submit}
                />
              ) : (
                <CartView
                  items={items}
                  expandedKey={expandedKey}
                  totalAmount={totalAmount}
                  onToggleItem={(key) =>
                    setExpandedKey((current) => (current === key ? null : key))
                  }
                  onRemoveItem={removeItem}
                  onCheckout={() => {
                    setStep("checkout")
                    setSearchOpen(false)
                    setExpandedKey(null)
                  }}
                />
              )}
            </>
          )}
        </div>
      </aside>
    </div>
  )
}
