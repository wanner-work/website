import formatPeriodDate from '@/methods/admin/period/formatPeriodDate'

// Formats a date in the admin time zone with German names, e.g. "EEE d. MMM".
export default function formatDate(date: Date | number, pattern: string) {
  return formatPeriodDate(date, pattern)
}
