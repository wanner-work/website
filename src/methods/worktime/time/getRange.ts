import getPeriodRange from '@/methods/admin/period/getPeriodRange'
import type Bucket from '@/types/admin/Bucket'
import type RangeKind from '@/types/admin/RangeKind'

// The period of the given kind that contains `anchor`, moved by `offset`
// periods, in the admin time zone. `to` is exclusive.
export default function getRange(
  kind: RangeKind,
  anchor: Date | number = Date.now(),
  offset = 0
) {
  const range = getPeriodRange({ view: kind, anchor, offset })

  return {
    kind,
    from: range.from,
    to: range.to,
    bucket: range.bucket as Bucket
  }
}
