import type Bucket from '@/types/admin/Bucket'
import type PeriodView from '@/types/admin/PeriodView'

// A resolved period: the instants (to exclusive), the bar size for charts and
// the two "yyyy-MM-dd" days that describe it in the URL.
export default interface PeriodRange {
  view: PeriodView
  from: Date
  to: Date
  bucket: Bucket
  fromDay: string
  toDay: string
}
