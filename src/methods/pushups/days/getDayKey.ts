import formatPeriodDate from '@/methods/admin/period/formatPeriodDate'

// The day of an instant in the admin time zone, as "2026-12-30".
export default function getDayKey(date: Date | number) {
  return formatPeriodDate(date, 'yyyy-MM-dd')
}
