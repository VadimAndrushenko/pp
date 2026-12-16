import { redirect } from "next/navigation"

import { dayOfWeekFromDate } from "@/collections/components/dateTimeUtils"
import { getEvents } from "@/lib/payload/events"
import { transformEvents } from "@/lib/transformData/eventsTransform"
import { getLocale } from "@/i18n/config"
import { withLocale } from "@/lib/locale"

export const dynamic = "force-dynamic"

const VENUE_TIME_ZONE = "Asia/Ho_Chi_Minh"

function nowInTimeZone(timeZone: string): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date())

  const value = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value)

  const hour = value("hour")
  return new Date(
    value("year"),
    value("month") - 1,
    value("day"),
    hour === 24 ? 0 : hour,
    value("minute"),
    value("second"),
  )
}

export default async function TodayPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = getLocale(lang)
  const now = nowInTimeZone(VENUE_TIME_ZONE)
  const today = dayOfWeekFromDate(now)
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`

  const events = await getEvents(locale).then((docs) => transformEvents(docs, now))
  const todays = events
    .filter((event) => event.dayOfWeek === today)
    .sort((a, b) => a.time.localeCompare(b.time))

  const target = todays.find((event) => event.time >= time) ?? todays[todays.length - 1]

  redirect(target ? withLocale(`/events/${target.slug}`, locale) : withLocale("/", locale), "replace")
}