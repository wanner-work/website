import { eq } from 'drizzle-orm'
import { invoiceSettings } from '../../../database/schema'
import type Executor from '../../../types/Executor'

// Reads the single settings row, created with defaults on first use. `lock`
// holds it until the transaction ends, so invoice numbers are given one
// after another.
export default async function getInvoiceSettings(
  executor: Executor,
  lock = false
) {
  await executor.insert(invoiceSettings).values({ id: 1 }).onConflictDoNothing()

  const query = executor
    .select()
    .from(invoiceSettings)
    .where(eq(invoiceSettings.id, 1))
  const [row] = lock ? await query.for('update') : await query

  return row!
}
