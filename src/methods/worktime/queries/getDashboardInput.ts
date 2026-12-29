import type SummaryInput from '@/interfaces/worktime/SummaryInput'
import type RangeKind from '@/types/admin/RangeKind'
import getRange from '../time/getRange'

// The summary input of the dashboard for a kind and period offset.
export default function getDashboardInput(
  kind: RangeKind,
  offset = 0,
  userIds?: string[],
  anchor?: Date | number
): SummaryInput {
  const range = getRange(kind, anchor ?? Date.now(), offset)

  return { from: range.from, to: range.to, bucket: range.bucket, userIds }
}
