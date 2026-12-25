import { TZDate } from '@date-fns/tz'
import { addDays, startOfDay } from 'date-fns'
import TIME from '@/constants/worktime/TIME'
import type Interval from '../../../interfaces/worktime/Interval'

// Cuts an interval at every midnight (in TIME.zone) it crosses, so that
// every entry belongs to exactly one day.
export default function splitAtMidnight(interval: Interval) {
  const parts: Interval[] = []
  let cursor = interval.startedAt

  while (cursor < interval.endedAt) {
    const midnight = startOfDay(addDays(new TZDate(cursor, TIME.zone), 1))
    const next = new Date(
      Math.min(midnight.getTime(), interval.endedAt.getTime())
    )

    parts.push({ startedAt: cursor, endedAt: next })
    cursor = next
  }

  return parts
}
