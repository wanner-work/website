import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { bills } from '../../../database/schema'
import requireBill from '../../../methods/invoices/bills/requireBill'
import requireDraft from '../../../methods/invoices/bills/requireDraft'
import requireTarget from '../../../methods/invoices/bills/requireTarget'
import storePositions from '../../../methods/invoices/bills/storePositions'
import billInputSchema from '../../../schemas/invoices/billInputSchema'
import billSchema from '../../../schemas/invoices/billSchema'

const update = os
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update an invoice draft',
      description:
        'Change a draft. `positions` replaces all lines. An issued invoice must be set back to draft first (invoices_bills_status).'
    })
  )
  .input(billInputSchema.partial().extend({ id: z.uuid() }))
  .output(billSchema)
  .handler(({ input }) =>
    database.transaction(async (executor) => {
      const { id, positions, ...values } = input

      const draft = await requireDraft(executor, id)

      await requireTarget(
        executor,
        values.clientId ?? draft.clientId,
        values.projectId === undefined ? draft.projectId : values.projectId
      )

      if (Object.values(values).some((value) => value !== undefined)) {
        await executor.update(bills).set(values).where(eq(bills.id, id))
      }

      if (positions) {
        await storePositions(executor, id, positions)
      }

      return requireBill(executor, id)
    })
  )

export default update
