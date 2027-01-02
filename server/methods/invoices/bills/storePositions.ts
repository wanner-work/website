import { eq } from 'drizzle-orm'
import type * as z from 'zod'
import { positions } from '../../../database/schema'
import type positionSchema from '../../../schemas/invoices/positionSchema'
import type Executor from '../../../types/Executor'

// Replaces the lines of an invoice.
export default async function storePositions(
  executor: Executor,
  billId: string,
  lines: z.output<typeof positionSchema>[]
) {
  await executor.delete(positions).where(eq(positions.billId, billId))
  await executor.insert(positions).values(
    lines.map((line, rank) => ({
      billId,
      rank,
      period: line.period,
      description: line.description,
      quantity: line.quantity,
      unit: line.unit,
      unitPrice: Math.round(line.unitPrice * 100)
    }))
  )
}
