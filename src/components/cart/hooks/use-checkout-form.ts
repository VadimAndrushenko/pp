"use client"

import { useCallback, useEffect, useState } from "react"
import {
  CHECKOUT_STORAGE_KEY,
  DEFAULT_CHECKOUT_FORM,
} from "@/components/cart/cart.constants"
import type { CheckoutForm } from "@/components/cart/cart.types"

export function useCheckoutForm() {
  const [form, setForm] = useState<CheckoutForm>(DEFAULT_CHECKOUT_FORM)

  const updateForm = useCallback((patch: Partial<CheckoutForm>) => {
    setForm((f) => ({ ...f, ...patch }))
  }, [])

  // восстановление данных оформления (имя, адрес и т.д.) после перезагрузки
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CHECKOUT_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as Partial<CheckoutForm>
      if (!parsed || typeof parsed !== "object") return
      const parsedContact =
        parsed.contact === "telegram" || parsed.contact === "whatsapp" || parsed.contact === "zalo"
          ? parsed.contact
          : null
      const validLocation =
        parsed.location &&
        typeof parsed.location.lat === "number" &&
        typeof parsed.location.lng === "number"
          ? parsed.location
          : null
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
      setForm((f) => ({
        ...f,
        name: typeof parsed.name === "string" ? parsed.name : f.name,
        address: typeof parsed.address === "string" ? parsed.address : f.address,
        comment: typeof parsed.comment === "string" ? parsed.comment : f.comment,
        contact: parsedContact ?? f.contact,
        telegram: typeof parsed.telegram === "string" ? parsed.telegram : f.telegram,
        phone: typeof parsed.phone === "string" ? parsed.phone : f.phone,
        location: validLocation ?? f.location,
      }))
    } catch {
      // ignore corrupted storage
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(form))
    } catch {
      // storage full or unavailable
    }
  }, [form])

  const tgValid = /^@[A-Za-z0-9_]{3,}$/.test(form.telegram.trim())
  const phoneValid = /^\+\d{8,14}$/.test(form.phone.trim())

  const contactHandle = (() => {
    if (form.contact === "telegram") {
      return tgValid ? form.telegram.trim() : null
    }
    return phoneValid ? form.phone.trim() : null
  })()

  const canSubmit =
    form.name.trim().length >= 2 && form.address.trim().length >= 5 && contactHandle !== null

  return {
    form,
    updateForm,
    tgValid,
    phoneValid,
    contactHandle,
    canSubmit,
  }
}
