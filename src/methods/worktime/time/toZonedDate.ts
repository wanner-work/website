import toPeriodDate from '@/methods/admin/period/toPeriodDate'

// "2026-12-19" + "08:30" → the instant in the admin time zone.
export default function toZonedDate(day: string, time: string) {
  return toPeriodDate(day, time)
}
