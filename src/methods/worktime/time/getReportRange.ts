import { differenceInCalendarDays } from 'date-fns'
import type Bucket from '@/types/worktime/Bucket'
import type RangeKind from '@/types/worktime/RangeKind'
import formatDate from '../format/formatDate'
import getRange from './getRange'
import toZonedDate from './toZonedDate'

interface Options {
  kind: RangeKind | 'custom'
  offset: number
  from?: string
  to?: string
}

// The period of the report page. A custom period runs from the start of
// `from` to the end of `to` (both "yyyy-MM-dd").
export default function getReportRange(options: Options) {
  if (options.kind !== 'custom') {
    return getRange(options.kind, Date.now(), options.offset)
  }

  const month = getRange('month')
  const fromDay = options.from ?? formatDate(month.from, 'yyyy-MM-dd')
  const toDay = options.to ?? formatDate(month.to.getTime() - 1, 'yyyy-MM-dd')
  const from = toZonedDate(fromDay, '00:00')
  const to = new Date(toZonedDate(toDay, '00:00').getTime() + 36 * 3600_000)
  const end = toZonedDate(formatDate(to, 'yyyy-MM-dd'), '00:00')
  const days = differenceInCalendarDays(end, from)
  const bucket: Bucket = days > 62 ? 'month' : 'day'

  return { kind: options.kind, from, to: end, bucket }
}
