import { TZDate } from '@date-fns/tz'
import TIME from '@/constants/admin/TIME'

// "2026-12-19" + "08:30" → the instant in the admin time zone.
export default function toPeriodDate(day: string, time: string) {
  const [year, month, date] = day.split('-').map(Number)
  const [hours, minutes] = time.split(':').map(Number)

  return new Date(
    new TZDate(
      year!,
      month! - 1,
      date!,
      hours ?? 0,
      minutes ?? 0,
      TIME.zone
    ).getTime()
  )
}
