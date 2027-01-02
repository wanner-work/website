import type PositionDraft from '@/interfaces/invoices/PositionDraft'
import createPosition from './createPosition'

// The same line once more. When its period is a plain year, the copy is for
// the year after it: that is how a yearly cost is entered year by year.
export default function copyPosition(position: PositionDraft) {
  const year = position.period.trim()

  return createPosition({
    ...position,
    period: /^\d{4}$/.test(year) ? String(Number(year) + 1) : position.period
  })
}
