import formatPeriodDate from '@/methods/admin/period/formatPeriodDate'
import toPeriodDate from '@/methods/admin/period/toPeriodDate'

// A calendar day ("yyyy-MM-dd") in German, e.g. "1. Januar 2027".
export default function formatDay(day: string, pattern = 'd. MMMM yyyy') {
  return formatPeriodDate(toPeriodDate(day, '12:00'), pattern)
}
