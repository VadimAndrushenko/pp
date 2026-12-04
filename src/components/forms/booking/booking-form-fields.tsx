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
  BOOKING_OCCASIONS as OCCASIONS,
  BOOKING_ZONES as ZONES,
} from "./booking.constants"

interface BookingFormFieldsProps {
  /** Минимальная дата — сегодня, чтобы нельзя было выбрать прошлое. */
  today: string
}

export function BookingFormFields({ today }: BookingFormFieldsProps) {
  return (
    <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* ── Имя ── */}
      <div className="lg:col-span-1">
        <label htmlFor="guestName" className={LABEL}>
          <Users className="h-3.5 w-3.5 text-accent" /> Ваше имя
          <span className="text-[#ef4444]">*</span>
        </label>
        <input
          id="guestName"
          name="guestName"
          type="text"
          required
          autoComplete="name"
          placeholder="Иван Иванов"
          className={FIELD}
        />
      </div>

      {/* ── Контакт ── */}
      <div className="lg:col-span-1">
        <label htmlFor="contact" className={LABEL}>
          <AtSign className="h-3.5 w-3.5 text-accent" /> Email / Telegram / WhatsApp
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
          <Calendar className="h-3.5 w-3.5 text-accent" /> Дата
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
          <AlarmClock className="h-3.5 w-3.5 text-accent" /> Время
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
          <Users className="h-3.5 w-3.5 text-accent" /> Сколько вас будет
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
            aria-label="Количество гостей"
            className={`${FIELD} pl-11`}
          />
        </div>
      </div>

      {/* ── Зона ── */}
      <div>
        <label htmlFor="zone" className={LABEL}>
          <MapPin className="h-3.5 w-3.5 text-accent" /> Где сесть
        </label>
        <select id="zone" name="zone" defaultValue="any" className={FIELD}>
          {ZONES.map(({ value, label }) => (
            <option key={value} value={value} className="bg-black">
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* ── Повод ── */}
      <div className="lg:col-span-2">
        <label htmlFor="occasion" className={LABEL}>
          <Sparkles className="h-3.5 w-3.5 text-accent" /> Повод
        </label>
        <select
          id="occasion"
          name="occasion"
          defaultValue="just-dinner"
          className={FIELD}
        >
          {OCCASIONS.map(({ value, label }) => (
            <option key={value} value={value} className="bg-black">
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* ── Пожелания ── */}
      <div className="lg:col-span-2">
        <label htmlFor="comment" className={LABEL}>
          Пожелания
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={4}
          placeholder="Аллергии, детский стул, любимый стол у сцены..."
          className={`${FIELD} resize-none`}
        />
      </div>
    </div>
  )
}
