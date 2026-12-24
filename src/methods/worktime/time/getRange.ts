import { TZDate } from '@date-fns/tz'
import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear
} from 'date-fns'
import RANGES from '@/constants/worktime/RANGES'
import TIME from '@/constants/worktime/TIME'
import type Bucket from '@/types/worktime/Bucket'
import type RangeKind from '@/types/worktime/RangeKind'

// The period of the given kind that contains `anchor`, moved by `offset`
// periods, in TIME.zone. `to` is exclusive.
export default function getRange(
  kind: RangeKind,
  anchor: Date | number = Date.now(),
  offset = 0
) {
  const date = new TZDate(+anchor, TIME.zone)
  const weekStartsOn = TIME.weekStartsOn as 1
  const periods = {
    day: () => {
      const from = addDays(startOfDay(date), offset)

      return { from, to: addDays(from, 1) }
    },
    week: () => {
      const from = addWeeks(startOfWeek(date, { weekStartsOn }), offset)

      return { from, to: addWeeks(from, 1) }
    },
    month: () => {
      const from = addMonths(startOfMonth(date), offset)

      return { from, to: addMonths(from, 1) }
    },
    year: () => {
      const from = addYears(startOfYear(date), offset)

      return { from, to: addYears(from, 1) }
    }
  }
  const { from, to } = periods[kind]()

  return {
    kind,
    from: new Date(from.getTime()),
    to: new Date(to.getTime()),
    bucket: RANGES[kind].bucket as Bucket
  }
}
