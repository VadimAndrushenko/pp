"use client"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"

import { sendNotification } from "@/lib/notify/client"
import { BookingFormFields } from "./booking-form-fields"
import { BookingFormSuccess } from "./booking-form-success"
import {
  BOOKING_OCCASIONS as OCCASIONS,
  BOOKING_REQUIRED_FIELDS as REQUIRED_FIELDS,
  BOOKING_ZONES as ZONES,
} from "./booking.constants"

export function BookingForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [showValidation, setShowValidation] = useState(false)

  function updateValidity(form: HTMLFormElement): boolean {
    const data = new FormData(form)
    const filled = (name: string) => String(data.get(name) ?? "").trim().length > 0
    const ok = REQUIRED_FIELDS.every(filled)
    if (ok) setShowValidation(false)
    return ok
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const ok = updateValidity(form)

    if (!ok || status === "sending") {
      if (!ok) setShowValidation(true)
      return
    }

    const data = new FormData(form)
    const val = (name: string) => String(data.get(name) ?? "").trim()

    setStatus("sending")

    const result = await sendNotification({
      type: "booking_request",
      data: {
        name: val("guestName"),
        contact: val("contact"),
        date: val("date"),
        time: val("time"),
        guests: val("guestsCount"),
        zone: ZONES.find((z) => z.value === data.get("zone"))?.label ?? "",
        occasion:
          OCCASIONS.find((o) => o.value === data.get("occasion"))?.label ?? "",
        comment: val("comment") || undefined,
      },
    })

    setStatus(result.ok ? "sent" : "error")
  }

  // Минимальная дата — сегодня, чтобы нельзя было выбрать прошлое.
  const today = new Date().toISOString().slice(0, 10)

  if (status === "sent") {
    return <BookingFormSuccess />
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={(e) => updateValidity(e.currentTarget)}
      data-testid="booking-form"
      noValidate
      className="relative overflow-hidden rounded-card border border-white/10 bg-gradient-to-br from-white/[0.03] via-transparent to-accent/[0.05] p-5 shadow-card-glow backdrop-blur-sm sm:p-8"
    >
      {/* Декоративные пятна-глоу в углах карточки */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--color-accent-dim), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-20 h-48 w-48 rounded-full opacity-40 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--color-accent-dim), transparent 70%)",
        }}
      />

      <BookingFormFields today={today} />

      <div className="relative mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* ── Ошибка ── */}
        {status === "error" && (
          <p className="rounded-xl border border-[#ef4444]/50 bg-[#ef4444]/10 px-4 py-3 text-sm text-[#ef4444] lg:col-span-2">
            Не удалось отправить заявку в Telegram. Попробуйте ещё раз.
          </p>
        )}

        {/* ── Подсказка о незаполненных полях ── */}
        {showValidation && (
          <p className="rounded-xl border border-[#ef4444]/50 bg-[#ef4444]/10 px-4 py-3 text-center text-sm text-[#ef4444] lg:col-span-2">
            Заполните обязательные поля: Ваше имя, Email / Telegram / WhatsApp, Дата, Время, Сколько
            вас будет
          </p>
        )}

        {/* ── Кнопка ── */}
        <button
          type="submit"
          disabled={status === "sending"}
          data-testid="booking-submit"
          className="hover-lift group flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 font-display text-sm font-bold uppercase tracking-widest text-black shadow-[0_0_25px_color-mix(in_srgb,var(--color-accent)_50%,transparent)] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 lg:col-span-2"
        >
          {status === "sending" ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Send className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          )}
          {status === "sending" ? "Отправляем..." : "Забронировать стол"}
        </button>

        <p className="text-center text-xs text-white/45 lg:col-span-2">
          Нажимая кнопку, вы соглашаетесь с тем, что мы перезвоним для подтверждения.
          Работаем ежедневно 24/7.
        </p>
      </div>
    </form>
  )
}
