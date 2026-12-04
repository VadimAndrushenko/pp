import { ContactForm } from "@/components/forms/contact/contact-form"

export function BanquetCta() {
  return (
    <ContactForm
      id="zayavka"
      title="Оставить заявку"
      showContactMeta={false}
      showSocials={false}
      withDate
      withTime
      messageLabel="Доп. вопросы"
      messagePlaceholder="Расскажите про мероприятие: повод, количество гостей, пожелания..."
      messageOptional
      submitLabel="Оставить заявку"
      submittedLabel="Заявка принята!"
      footerHint="Мы свяжемся с вами в ближайшее время и обсудим все детали."
    />
  )
}
