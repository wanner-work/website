import { ORPCError } from '@orpc/server'
import type Executor from '../../../types/Executor'
import requireBill from './requireBill'

// Only drafts can be changed or deleted.
export default async function requireDraft(executor: Executor, id: string) {
  const bill = await requireBill(executor, id, true)

  if (bill.status !== 'draft') {
    throw new ORPCError('CONFLICT', {
      message:
        'Die Rechnung ist ausgestellt. Setze sie zuerst auf Entwurf zurück.'
    })
  }

  return bill
}
