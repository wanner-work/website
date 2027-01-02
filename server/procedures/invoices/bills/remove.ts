import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { bills } from '../../../database/schema'
import requireDraft from '../../../methods/invoices/bills/requireDraft'

const remove = os
  .meta(
    openapi({
      method: 'DELETE',
      summary: 'Delete an invoice draft',
      description:
        'Permanently delete a draft. Issued invoices cannot be deleted. Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ id: z.uuid() }))
  .handler(({ input }) =>
    database.transaction(async (executor) => {
      await requireDraft(executor, input.id)
      await executor.delete(bills).where(eq(bills.id, input.id))

      return { id: input.id }
    })
  )

export default remove
