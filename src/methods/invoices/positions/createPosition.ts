import type PositionDraft from '@/interfaces/invoices/PositionDraft'

export default function createPosition(
  values: Partial<PositionDraft> = {}
): PositionDraft {
  return {
    period: '',
    description: '',
    quantity: '1',
    unit: '',
    unitPrice: '',
    ...values,
    key: crypto.randomUUID()
  }
}
