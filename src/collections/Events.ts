import type { CollectionConfig } from "payload"
import {
  computeDateForDayOfWeek,
  computePartsFromIsoDate,
} from "./components/dateTimeUtils"
import { slugify } from "./components/slugify"
import { revalidateSite } from "@/lib/revalidate"
import { CONTENT_CACHE_TAGS } from "@/lib/content-cache"

function resolveSchedule(siblingData: Record<string, unknown>) {
  const scheduleType = siblingData?.scheduleType as string | undefined
  const dayOfWeek = siblingData?.dayOfWeek as string | undefined
  const specificDate = siblingData?.specificDate as string | undefined

  if (scheduleType === "one-off" && specificDate) {
    const parts = computePartsFromIsoDate(specificDate)
    if (parts) return parts
  }

  return {
    date: dayOfWeek ? computeDateForDayOfWeek(dayOfWeek).date : "",
    month: dayOfWeek ? computeDateForDayOfWeek(dayOfWeek).month : "",
    dayOfWeek: dayOfWeek ?? "Понедельник",
  }
}

export const Events: CollectionConfig = {
  slug: "events",
  admin: {
    useAsTitle: "title",
    group: "Контент",
    defaultColumns: ["title", "date", "updatedAt"],
    components: {
      beforeList: ["/src/collections/components/EventsDaysTabs"],
    },
  },
  hooks: {
    afterChange: [
      async ({ doc }) => {
        await revalidateSite({
          extraPaths: [`/events/${doc.slug}`],
          tags: [CONTENT_CACHE_TAGS.events],
        })
        return doc
      },
    ],
    afterDelete: [
      async ({ doc }) => {
        await revalidateSite({
          extraPaths: [`/events/${doc.slug}`],
          tags: [CONTENT_CACHE_TAGS.events],
        })
        return doc
      },
    ],
  },
  fields: [
    {
      name: "title",
      localized: true,
      type: "text",
      label: "Название",
      required: true,
      admin: {
        description: "Название события. Например: «Караоке-батл»",
      },
    },
    {
      name: "slug",
      type: "text",
      label: "Slug",
      required: true,
      unique: true,
      index: true,
      admin: {
        hidden: true,
      },
      hooks: {
        beforeValidate: [
          ({ siblingData, value }) =>
            value
              ? (value as string)
              : slugify((siblingData?.title as string) || "") || "event",
        ],
      },
    },
    {
      name: "cardSubtitle",
      localized: true,
      type: "text",
      label: "Описание на карточке",
      required: true,
      admin: {
        description:
          "Строка под названием в карточке афиши и в карусели. Используется только в карточке — на странице события не выводится.",
      },
    },
    {
      name: "category",
      localized: true,
      type: "text",
      label: "Категория",
      required: true,
      defaultValue: "Шоу",
      admin: {
        description:
          "Любое слово, которое показывается на карточке события, например «Шоу», «Караоке», «Квиз».",
      },
    },
    {
      name: "date",
      type: "text",
      label: "День",
      required: true,
      admin: { hidden: true },
      hooks: {
        beforeValidate: [
          ({ siblingData }) => resolveSchedule(siblingData).date,
        ],
      },
    },
    {
      name: "month",
      type: "text",
      label: "Месяц",
      required: true,
      admin: { hidden: true },
      hooks: {
        beforeValidate: [
          ({ siblingData }) => resolveSchedule(siblingData).month,
        ],
      },
    },
    {
      name: "dayOfWeek",
      type: "select",
      label: "День недели",
      required: true,
      defaultValue: "Понедельник",
      options: [
        { label: "Понедельник", value: "Понедельник" },
        { label: "Вторник", value: "Вторник" },
        { label: "Среда", value: "Среда" },
        { label: "Четверг", value: "Четверг" },
        { label: "Пятница", value: "Пятница" },
        { label: "Суббота", value: "Суббота" },
        { label: "Воскресенье", value: "Воскресенье" },
      ],
      admin: { hidden: true },
      hooks: {
        beforeValidate: [
          ({ siblingData }) => resolveSchedule(siblingData).dayOfWeek,
        ],
      },
    },
    {
      name: "time",
      type: "text",
      label: "Время",
      required: true,
      defaultValue: "20:00",
      admin: { hidden: true },
    },
    {
      name: "scheduleType",
      type: "select",
      label: "Тип расписания",
      required: true,
      defaultValue: "recurring",
      options: [
        { label: "Постоянное", value: "recurring" },
        { label: "Одноразовое", value: "one-off" },
      ],
      admin: { hidden: true },
    },
    {
      name: "specificDate",
      type: "text",
      label: "Дата (одноразовое)",
      admin: { hidden: true },
    },
    {
      type: "ui",
      name: "eventSchedule",
      admin: {
        components: {
          Field: "/src/collections/components/EventDateTimeField",
        },
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Изображение",
      required: true,
    },
    {
      name: "admission",
      type: "select",
      label: "Вход",
      required: true,
      options: [
        { label: "Бесплатно", value: "free" },
        { label: "Платно", value: "paid" },
      ],
      defaultValue: "free",
      admin: {
        description: "Показывать «Вход свободный» или «Платно» на сайте.",
      },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Страница события",
          fields: [
            {
              name: "accentColor",
              type: "text",
              label: "Цвет акцента страницы (hex)",
              admin: {
                description:
                  "Цвет кнопок, заголовков и свечений на этой странице события. Например: #2E6BFF. Пусто — стандартный оранжевый.",
              },
              validate: (value: unknown) => {
                if (!value) return true
                const hex = String(value).trim().replace(/^#/, "")
                return /^([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex)
                  ? true
                  : "Введите HEX-цвет, например #2E6BFF"
              },
            },
            {
              type: "collapsible",
              label: "Hero и программа",
              fields: [
                {
                  name: "heroLines",
                  type: "array",
                  label: "Строки заголовка (до 3)",
                  required: true,
                  minRows: 1,
                  maxRows: 3,
                  admin: {
                    description:
                      "Крупный заголовок только на странице события. Название события сюда не подставляется — заполните вручную.",
                  },
                  fields: [
                    {
                      name: "line",
                      localized: true,
                      type: "text",
                      label: "Строка",
                      required: true,
                      admin: {
                        description: "Одна строка заголовка. Например: «Караоке-батл каждый четверг»",
                      },
                    },
                  ],
                },
                {
                  name: "heroSubtitle",
                  localized: true,
                  type: "text",
                  label: "Подзаголовок события",
                  required: true,
                  admin: {
                    description:
                      "Фраза под крупным заголовком только на странице события. В карточку афиши не выводится — для карточки есть поле «Описание на карточке».",
                  },
                },
                {
                  name: "description",
                  localized: true,
                  type: "textarea",
                  label: "Описание",
                  required: true,
                  admin: {
                    description:
                      "Полное описание на странице события. В карточках афиши и карусели не выводится — для них есть поле «Описание на карточке».",
                  },
                },
                {
                  name: "programHeading",
                  localized: true,
                  type: "text",
                  label: "Заголовок программы",
                  required: true,
                  defaultValue: "В ПРОГРАММЕ",
                  admin: {
                    description: "Заголовок блока программы. По умолчанию: «В ПРОГРАММЕ»",
                  },
                },
                {
                  name: "features",
                  type: "array",
                  label: "Пункты программы",
                  admin: {
                    description:
                      "Чем интересно событие. Например: «живой звук», «розыгрыши», «хиты 90-х».",
                  },
                  fields: [
                    {
                      name: "icon",
                      type: "text",
                      label: "Иконка",
                      admin: {
                        components: {
                          Field: "/src/collections/components/IconPickerField",
                        },
                      },
                    },
                    {
                      name: "title",
                      localized: true,
                      type: "text",
                      label: "Название",
                      admin: {
                        description: "Короткое название пункта. Например: «Живой звук»",
                      },
                    },
                    {
                      name: "desc",
                      localized: true,
                      type: "text",
                      label: "Описание",
                      admin: {
                        description: "Пара слов о пункте. Например: «Музыка вживую до полуночи»",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "SEO",
          admin: {
            description: "Как страница выглядит в поиске и при отправке ссылки в мессенджер.",
          },
          fields: [
            {
              name: "seoTitle",
              localized: true,
              type: "text",
              label: "Title страницы",
              required: true,
              maxLength: 70,
              admin: {
                description:
                  "Заголовок в выдаче поиска. Оставьте пустым — подставится название события.",
              },
              hooks: {
                beforeValidate: [
                  ({ siblingData, value }) =>
                    (value as string) ||
                    `${(siblingData?.title as string) || "Событие"} | POIDEM POZHREM!`,
                ],
              },
            },
            {
              name: "seoDescription",
              localized: true,
              type: "textarea",
              label: "Description страницы",
              required: true,
              maxLength: 180,
              admin: {
                description:
                  "Описание под заголовком в выдаче. Оптимально 140–160 символов. Оставьте пустым — подставится описание события.",
              },
              hooks: {
                beforeValidate: [
                  ({ siblingData, value }) =>
                    (value as string) || ((siblingData?.description as string) || ""),
                ],
              },
            },
            {
              name: "seoKeywords",
              localized: true,
              type: "text",
              label: "Ключевые слова",
              required: true,
              admin: {
                description:
                  "Через запятую. Поисковики их не учитывают, но помогают вам самим находить событие в админке. Пример: караоке, фукуок, четверг",
              },
              hooks: {
                beforeValidate: [
                  ({ siblingData, value, req }) => {
                    if (value) return value as string
                    const isEn = req.locale === "en"
                    const title = (siblingData?.title as string) || (isEn ? "event" : "событие")
                    return `${title}, POIDEM POZHREM, ${isEn ? "Phu Quoc" : "Фукуок"}`
                  },
                ],
              },
            },
          ],
        },
      ],
    },
  ],
}
