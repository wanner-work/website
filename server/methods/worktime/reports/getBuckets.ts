import { TZDate } from '@date-fns/tz'
import {
  addDays,
  addHours,
  addMonths,
  addYears,
  startOfDay,
  startOfHour,
  startOfMonth,
  startOfYear
} from 'date-fns'
import TIME from '@/constants/admin/TIME'
import type Bucket from '@/types/admin/Bucket'

const steps = {
  hour: { start: startOfHour, add: addHours },
  day: { start: startOfDay, add: addDays },
  month: { start: startOfMonth, add: addMonths },
  year: { start: startOfYear, add: addYears }
}

// The start of every bucket in the period, in TIME.zone.
export default function getBuckets(from: Date, to: Date, bucket: Bucket) {
  const step = steps[bucket]
  const starts: Date[] = []
  let cursor = step.start(new TZDate(from, TIME.zone))

  while (cursor < to && starts.length < 1000) {
    starts.push(new Date(cursor.getTime()))
    cursor = step.add(cursor, 1)
  }

  return starts
}
