import type PeriodBounds from '@/interfaces/admin/PeriodBounds'
import getPeriodRange from '@/methods/admin/period/getPeriodRange'
import type PeriodView from '@/types/admin/PeriodView'

interface Options {
  kind: PeriodView
  offset: number
  from?: string
  to?: string
  bounds?: PeriodBounds | null
}

// The period of the report page. A custom period runs from the start of
// `from` to the end of `to` (both "yyyy-MM-dd"); the all view uses the
// bounds of the selection.
export default function getReportRange(options: Options) {
  const range = getPeriodRange({
    view: options.kind,
    offset: options.offset,
    from: options.from,
    to: options.to,
    bounds: options.bounds
  })

  return {
    kind: options.kind,
    from: range.from,
    to: range.to,
    bucket: range.bucket
  }
}
