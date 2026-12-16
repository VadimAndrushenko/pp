import { AtSign, Calendar, Clock, MessageSquare, User } from "lucide-react"
import { useDictionary } from "@/components/providers/locale-provider"

import {
  CONTACT_FIELD_CLS,
  CONTACT_LABEL_CLS,
  CONTACT_REQUIRED_CLS,
} from "./contact-form.constants"

interface ContactFormFieldsProps {
  withDate: boolean
  withTime: boolean
  messageLabel: string
  messagePlaceholder: string
  messageOptional: boolean
}

export function ContactFormFields({
  withDate,
  withTime,
  messageLabel,
  messagePlaceholder,
  messageOptional,
}: ContactFormFieldsProps) {
  const f = useDictionary().contactForm
  const showExtras = withDate || withTime

  return (
    <>
      <label className="flex flex-col gap-1.5">
        <span className={CONTACT_LABEL_CLS}>
          <User className="h-3.5 w-3.5 text-accent" />
          {f.name} <span className={CONTACT_REQUIRED_CLS}>*</span>
        </span>
        <input
          required
          type="text"
          name="name"
          data-testid="contact-form-name"
          placeholder={f.namePlaceholder}
          className={CONTACT_FIELD_CLS}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className={CONTACT_LABEL_CLS}>
          <AtSign className="h-3.5 w-3.5 text-accent" />
          Email / Telegram / WhatsApp <span className={CONTACT_REQUIRED_CLS}>*</span>
        </span>
        <input
          required
          type="text"
          name="contact"
          data-testid="contact-form-contact"
          placeholder="example@mail.com / @username / +1234567890"
          className={CONTACT_FIELD_CLS}
        />
      </label>

      {showExtras && (
        <div
          className={`grid grid-cols-1 gap-4 lg:col-span-2 ${
            withDate && withTime ? "sm:grid-cols-2" : "sm:grid-cols-1"
          }`}
        >
          {withDate && (
            <label className="flex flex-col gap-1.5">
              <span className={CONTACT_LABEL_CLS}>
                <Calendar className="h-3.5 w-3.5 text-accent" />
                {f.desiredDate}
              </span>
              <input
                type="date"
                name="date"
                data-testid="contact-form-date"
                className={`${CONTACT_FIELD_CLS} [color-scheme:dark]`}
              />
            </label>
          )}
          {withTime && (
            <label className="flex flex-col gap-1.5">
              <span className={CONTACT_LABEL_CLS}>
                <Clock className="h-3.5 w-3.5 text-accent" />
                {f.desiredTime}
              </span>
              <input
                type="time"
                name="time"
                data-testid="contact-form-time"
                className={`${CONTACT_FIELD_CLS} [color-scheme:dark]`}
              />
            </label>
          )}
        </div>
      )}

      <label className="flex flex-col gap-1.5 lg:col-span-2">
        <span className={CONTACT_LABEL_CLS}>
          <MessageSquare className="h-3.5 w-3.5 text-accent" />
          {messageLabel}
          {!messageOptional && <span className={CONTACT_REQUIRED_CLS}>*</span>}
        </span>
        <textarea
          required={!messageOptional}
          name="message"
          data-testid="contact-form-message"
          placeholder={messagePlaceholder}
          rows={4}
          className={`${CONTACT_FIELD_CLS} resize-none`}
        />
      </label>
    </>
  )
}
