import { ORPCError } from '@orpc/server'
import { eq } from 'drizzle-orm'
import { bills } from '../../../database/schema'
import type Executor from '../../../types/Executor'
import findBills from './findBills'

// The invoice, or NOT_FOUND. `lock` holds its row until the transaction
// ends, so two writes never change it at the same time.
export default async function requireBill(
  executor: Executor,
  id: string,
  lock = false
) {
  if (lock) {
    await executor
      .select({ id: bills.id })
      .from(bills)
      .where(eq(bills.id, id))
      .for('update')
  }

  const [bill] = await findBills(executor, { ids: [id] })

  if (!bill) {
    throw new ORPCError('NOT_FOUND', { message: 'Rechnung nicht gefunden.' })
  }

  return bill
}
