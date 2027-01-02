import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import findBills from '../../../methods/invoices/bills/findBills'
import billSchema from '../../../schemas/invoices/billSchema'

const list = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'List invoices',
      description: 'List invoices with their lines and totals, newest first.'
    })
  )
  .input(
    z.object({
      status: z
        .enum(['draft', 'open', 'paid'])
        .optional()
        .describe('Only invoices in this state. Omit for all.')
    })
  )
  .output(z.array(billSchema))
  .handler(({ input }) => findBills(database, input))

export default list
