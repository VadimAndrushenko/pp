export interface ContactFormProps {
  /** Заголовок карточки формы */
  title?: string
  /** Показать бейджи с email/сайтом в шапке */
  showContactMeta?: boolean
  /** Показать блок соц-сетей под формой */
  showSocials?: boolean
  /** Дополнительное поле: желаемая дата */
  withDate?: boolean
  /** Дополнительное поле: желаемое время */
  withTime?: boolean
  /** Подпись для поля «сообщение» — например «Доп. вопросы» */
  messageLabel?: string
  /** Плейсхолдер для поля «сообщение» */
  messagePlaceholder?: string
  /** Пометить «сообщение» как необязательное */
  messageOptional?: boolean
  /** Подпись кнопки отправки */
  submitLabel?: string
  /** Подпись после успешной отправки */
  submittedLabel?: string
  /** Приписка под кнопкой */
  footerHint?: string
  /** Идентификатор для якорной прокрутки */
  id?: string
  className?: string
}
