export const DAY_FILTERS = [
  { param: "all", label: "Все дни" },
  { param: "mon", label: "Понедельник" },
  { param: "tue", label: "Вторник" },
  { param: "wed", label: "Среда" },
  { param: "thu", label: "Четверг" },
  { param: "fri", label: "Пятница" },
  { param: "sat", label: "Суббота" },
  { param: "sun", label: "Воскресенье" },
] as const

export const DAY_PARAMS = DAY_FILTERS.map((day) => day.param)

export type DayParam = (typeof DAY_PARAMS)[number]

export const isDayParam = (value: string | null): value is DayParam =>
  !!value && DAY_PARAMS.includes(value as DayParam)
