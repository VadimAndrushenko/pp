"use client"

import { useState } from "react"

import type { CartItem } from "@/components/cart/cart-context"
import type { CheckoutForm } from "@/components/cart/cart.types"
import { CHAT_CONTACTS } from "@/config/contact-methods"
import { getPrices } from "@/lib/pricing"
import { sendNotification } from "@/lib/notify/client"

interface UseOrderSubmitOptions {
  items: CartItem[]
  form: CheckoutForm
  contactHandle: string | null
  deliveryFee: number
  grandTotal: number
  canSubmit: boolean
  onSuccess: (items: ReturnType<typeof toOrderItems>, total: number) => void
}

function toOrderItems(items: CartItem[]) {
  return items.map((item) => {
    const prices = getPrices(item.dish)
    return {
      dishId: item.dish.id,
      name: item.dish.name,
      quantity: item.quantity,
      price: prices.final,
      original: prices.original,
      discount: prices.hasDiscount ? item.dish.discount : undefined,
      outOfStock: !!item.dish.outOfStock,
    }
  })
}

export function useOrderSubmit({
  items,
  form,
  contactHandle,
  deliveryFee,
  grandTotal,
  canSubmit,
  onSuccess,
}: UseOrderSubmitOptions) {
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)

  async function submit() {
    if (!canSubmit || sending) return

    const orderItems = toOrderItems(items)

    setSending(true)
    setSendError(false)

    const result = await sendNotification({
      type: "order_request",
      data: {
        name: form.name.trim(),
        address: form.address.trim(),
        contactMethod:
          CHAT_CONTACTS.find((c) => c.id === form.contact)?.label ?? form.contact,
        contact: contactHandle ?? "",
        comment: form.comment.trim() || undefined,
        items: orderItems,
        deliveryFee,
        total: grandTotal,
      },
    })

    setSending(false)

    if (!result.ok) {
      setSendError(true)
      return
    }

    onSuccess(orderItems, grandTotal)
  }

  return { sending, sendError, submit }
}
