import type PositionDraft from '@/interfaces/invoices/PositionDraft'
import parseDecimal from '../format/parseDecimal'

// The line as the API takes it, or null while it is incomplete.
export default function parsePosition(position: PositionDraft) {
  const quantity = parseDecimal(position.quantity, 3)
  const unitPrice = parseDecimal(position.unitPrice, 2)

  if (
    !position.description.trim() ||
    quantity === null ||
    quantity <= 0 ||
    unitPrice === null
  ) {
    return null
  }

  return {
    period: position.period,
    description: position.description,
    quantity,
    unit: position.unit,
    unitPrice
  }
}
