import { TZDate } from '@date-fns/tz'
import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  differenceInCalendarDays,
  differenceInCalendarMonths,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear
} from 'date-fns'
import TIME from '@/constants/admin/TIME'
import type PeriodBounds from '@/interfaces/admin/PeriodBounds'
import type PeriodRange from '@/interfaces/admin/PeriodRange'
import type Bucket from '@/types/admin/Bucket'
import type PeriodView from '@/types/admin/PeriodView'
import formatPeriodDate from './formatPeriodDate'
import toPeriodDate from './toPeriodDate'

interface Options {
  view: PeriodView
  anchor?: Date | number
  offset?: number
  from?: string
  to?: string
  bounds?: PeriodBounds | null
}

const BUCKETS = {
  day: 'hour',
  week: 'day',
  month: 'day',
  year: 'month'
} as const

// The period of the given view that contains `anchor`, moved by `offset`
// periods, in the admin time zone. `to` is exclusive. A custom period runs
// from the start of `from` to the end of `to` (both "yyyy-MM-dd"). The all
// view runs from the month of the first entry to the end of the current
// month (or of the last entry when it is later); without bounds it falls
// back to the current month.
export default function getPeriodRange(options: Options): PeriodRange {
  const { view, anchor = Date.now(), offset = 0, from, to, bounds } = options

  if (view === 'all') {
    const month = getPeriodRange({ view: 'month', anchor })

    if (!bounds) {
      return {
        view,
        from: month.from,
        to: month.to,
        bucket: 'month',
        fromDay: month.fromDay,
        toDay: month.toDay
      }
    }

    const start = startOfMonth(new TZDate(bounds.first.getTime(), TIME.zone))
    const end = addMonths(
      startOfMonth(
        new TZDate(Math.max(bounds.last.getTime(), +anchor), TIME.zone)
      ),
      1
    )
    const fromDate = new Date(start.getTime())
    const toDate = new Date(end.getTime())
    const months = differenceInCalendarMonths(end, start)
    const bucket: Bucket = months > 36 ? 'year' : 'month'

    return {
      view,
      from: fromDate,
      to: toDate,
      bucket,
      fromDay: formatPeriodDate(fromDate, 'yyyy-MM-dd'),
      toDay: formatPeriodDate(toDate.getTime() - 1, 'yyyy-MM-dd')
    }
  }

  if (view === 'custom') {
    const month = getPeriodRange({ view: 'month', anchor })
    const fromDay = from ?? formatPeriodDate(month.from, 'yyyy-MM-dd')
    const toDay = to ?? formatPeriodDate(month.to.getTime() - 1, 'yyyy-MM-dd')
    const start = toPeriodDate(fromDay, '00:00')
    // +36h lands on the day after `toDay` in any DST state.
    const nextDay = formatPeriodDate(
      toPeriodDate(toDay, '00:00').getTime() + 36 * 3600_000,
      'yyyy-MM-dd'
    )
    const next = toPeriodDate(nextDay, '00:00')
    // A reversed or empty range still covers at least the day of `fromDay`.
    const end =
      next.getTime() > start.getTime()
        ? next
        : toPeriodDate(
            formatPeriodDate(start.getTime() + 36 * 3600_000, 'yyyy-MM-dd'),
            '00:00'
          )
    const days = differenceInCalendarDays(end, start)
    const bucket: Bucket = days > 62 ? 'month' : 'day'

    return {
      view,
      from: start,
      to: end,
      bucket,
      fromDay,
      toDay: formatPeriodDate(end.getTime() - 1, 'yyyy-MM-dd')
    }
  }

  const date = new TZDate(+anchor, TIME.zone)
  const weekStartsOn = TIME.weekStartsOn as 1
  const periods = {
    day: () => {
      const first = addDays(startOfDay(date), offset)

      return { from: first, to: addDays(first, 1) }
    },
    week: () => {
      const first = addWeeks(startOfWeek(date, { weekStartsOn }), offset)

      return { from: first, to: addWeeks(first, 1) }
    },
    month: () => {
      const first = addMonths(startOfMonth(date), offset)

      return { from: first, to: addMonths(first, 1) }
    },
    year: () => {
      const first = addYears(startOfYear(date), offset)

      return { from: first, to: addYears(first, 1) }
    }
  }
  const { from: first, to: next } = periods[view]()
  const fromDate = new Date(first.getTime())
  const toDate = new Date(next.getTime())

  return {
    view,
    from: fromDate,
    to: toDate,
    bucket: BUCKETS[view],
    fromDay: formatPeriodDate(fromDate, 'yyyy-MM-dd'),
    toDay: formatPeriodDate(toDate.getTime() - 1, 'yyyy-MM-dd')
  }
}
