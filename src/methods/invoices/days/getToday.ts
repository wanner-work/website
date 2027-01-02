import formatPeriodDate from '@/methods/admin/period/formatPeriodDate'

// Today in Europe/Zurich as "yyyy-MM-dd".
export default function getToday() {
  return formatPeriodDate(Date.now(), 'yyyy-MM-dd')
}
