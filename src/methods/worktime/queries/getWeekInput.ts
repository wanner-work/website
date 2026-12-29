import type SummaryInput from '@/interfaces/worktime/SummaryInput'
import getRange from '../time/getRange'

// The summary input of this week (daily buckets) for the week hero, the
// worktime preview and the dashboard prefetch.
export default function getWeekInput(
  userIds?: string[],
  anchor?: Date | number
): SummaryInput {
  const week = getRange('week', anchor ?? Date.now())

  return { from: week.from, to: week.to, userIds }
}
