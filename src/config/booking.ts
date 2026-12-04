export interface BookingStep {
  step: string
  title: string
  description: string
}

export const BOOKING_STEPS: BookingStep[] = [
  {
    step: "01",
    title: "Оставляете заявку",
    description: "Заполняете форму — это занимает минуту и ни к чему не обязывает.",
  },
  {
    step: "02",
    title: "Мы перезваниваем",
    description: "Подтверждаем время, зону и любые пожелания по телефону.",
  },
  {
    step: "03",
    title: "Стол ваш",
    description: "Встречаем вас, накрываем стол. Остальное — наша забота.",
  },
]
