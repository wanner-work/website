import { TZDate } from '@date-fns/tz'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import TIME from '@/constants/worktime/TIME'

// Formats a date in TIME.zone with German names, e.g. "EEE d. MMM".
export default function formatDate(date: Date | number, pattern: string) {
  return format(new TZDate(+date, TIME.zone), pattern, { locale: de })
}
