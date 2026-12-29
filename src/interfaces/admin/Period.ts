import type PeriodView from '@/types/admin/PeriodView'
import type PeriodRange from './PeriodRange'

// The state of the period kit: the chosen view and range, and the actions
// that move it. All of it lives in the URL search params.
export default interface Period {
  view: PeriodView
  views: PeriodView[]
  offset: number
  range: PeriodRange
  title: string
  detail?: string
  isCurrent: boolean
  setView: (view: PeriodView) => void
  previous: () => void
  next: () => void
  today: () => void
  setCustom: (range: { from?: string; to?: string }) => void
}
