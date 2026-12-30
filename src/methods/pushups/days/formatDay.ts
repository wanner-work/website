import formatPeriodDate from '@/methods/admin/period/formatPeriodDate'

// Formats a day key ("2026-12-30") with German names, e.g. "EEEE, d. MMMM".
// Noon UTC lies on the same calendar day in the admin time zone.
export default function formatDay(day: string, pattern: string) {
  return formatPeriodDate(new Date(`${day}T12:00:00Z`), pattern)
}
