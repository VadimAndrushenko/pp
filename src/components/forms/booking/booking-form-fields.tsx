import {
  AlarmClock,
  AtSign,
  Calendar,
  Hash,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react"

import {
  BOOKING_FIELD_CLS as FIELD,
  BOOKING_LABEL_CLS as LABEL,
} from "./booking.constants"
import { useDictionary } from "@/components/providers/locale-provider"

interface BookingFormFieldsProps {
  /** Минимальная дата — сегодня, чтобы нельзя было выбрать прошлое. */
  today: string
}

export function BookingFormFields({ today }: BookingFormFieldsProps) {
  const f = useDictionary().bookingForm
  return (
    <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* ── Имя ── */}
      <div className="lg:col-span-1">
        <label htmlFor="guestName" className={LABEL}>
          <Users className="h-3.5 w-3.5 text-accent" /> {f.name}
          <span className="text-[#ef4444]">*</span>
        </label>
        <input
          id="guestName"
          name="guestName"
          type="text"
          required
          autoComplete="name"
          placeholder={f.namePlaceholder}
          className={FIELD}
        />
      </div>

      {/* ── Контакт ── */}
      <div className="lg:col-span-1">
        <label htmlFor="contact" className={LABEL}>
          <AtSign className="h-3.5 w-3.5 text-accent" /> {f.contact}
          <span className="text-[#ef4444]">*</span>
        </label>
        <input
          id="contact"
          name="contact"
          type="text"
          required
          autoComplete="off"
          placeholder="example@mail.com / @username / +1234567890"
          className={FIELD}
        />
      </div>

      {/* ── Дата ── */}
      <div>
        <label htmlFor="date" className={LABEL}>
          <Calendar className="h-3.5 w-3.5 text-accent" /> {f.date}
          <span className="text-[#ef4444]">*</span>
        </label>
        <input
          id="date"
          name="date"
          type="date"
          required
          min={today}
          className={FIELD}
        />
      </div>

      {/* ── Время ── */}
      <div>
        <label htmlFor="time" className={LABEL}>
          <AlarmClock className="h-3.5 w-3.5 text-accent" /> {f.time}
          <span className="text-[#ef4444]">*</span>
        </label>
        <input
          id="time"
          name="time"
          type="time"
          required
          className={FIELD}
        />
      </div>

      {/* ── Гости: обычное числовое поле ── */}
      <div>
        <label htmlFor="guestsCount" className={LABEL}>
          <Users className="h-3.5 w-3.5 text-accent" /> {f.guests}
          <span className="text-[#ef4444]">*</span>
        </label>
        <div className="relative">
          <Hash className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input
            id="guestsCount"
            name="guestsCount"
            type="number"
            required
            min={1}
            max={60}
            defaultValue={4}
            placeholder="4"
            aria-label={f.guestsAria}
            className={`${FIELD} pl-11`}
          />
        </div>
      </div>

      {/* ── Зона ── */}
      <div>
        <label htmlFor="zone" className={LABEL}>
          <MapPin className="h-3.5 w-3.5 text-accent" /> {f.zone}
        </label>
        <select id="zone" name="zone" defaultValue="any" className={FIELD}>
          {f.zones.map(({ value, label }) => (
            <option key={value} value={value} className="bg-black">
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* ── Повод ── */}
      <div className="lg:col-span-2">
        <label htmlFor="occasion" className={LABEL}>
          <Sparkles className="h-3.5 w-3.5 text-accent" /> {f.occasion}
        </label>
        <select
          id="occasion"
          name="occasion"
          defaultValue="just-dinner"
          className={FIELD}
        >
          {f.occasions.map(({ value, label }) => (
            <option key={value} value={value} className="bg-black">
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* ── Пожелания ── */}
      <div className="lg:col-span-2">
        <label htmlFor="comment" className={LABEL}>
          {f.wishes}
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={4}
          placeholder={f.wishesPlaceholder}
          className={`${FIELD} resize-none`}
        />
      </div>
    </div>
  )
}
