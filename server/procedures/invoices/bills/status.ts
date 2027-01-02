import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import getToday from '@/methods/invoices/days/getToday'
import database from '../../../database/database'
import { bills } from '../../../database/schema'
import issueBill from '../../../methods/invoices/bills/issueBill'
import requireBill from '../../../methods/invoices/bills/requireBill'
import billSchema from '../../../schemas/invoices/billSchema'
import daySchema from '../../../schemas/invoices/daySchema'

const status = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Issue an invoice or change its state',
      description:
        'draft → open issues the invoice: it gets its number and can no longer be edited. open → paid records the payment, paid → open takes it back. open → draft reopens it for editing; it keeps its number. Ask the user before issuing or reopening.'
    })
  )
  .input(
    z.object({
      id: z.uuid(),
      status: z.enum(['draft', 'open', 'paid']),
      paidOn: daySchema
        .optional()
        .describe('Day the money arrived, only for "paid". Default today.')
    })
  )
  .output(billSchema)
  .handler(({ input }) =>
    database.transaction(async (executor) => {
      const bill = await requireBill(executor, input.id, true)
      const change = `${bill.status}-${input.status}`

      if (change === 'draft-open') {
        await issueBill(executor, bill)
      } else if (change === 'open-paid') {
        await executor
          .update(bills)
          .set({ status: 'paid', paidOn: input.paidOn ?? getToday() })
          .where(eq(bills.id, bill.id))
      } else if (change === 'paid-open') {
        await executor
          .update(bills)
          .set({ status: 'open', paidOn: null })
          .where(eq(bills.id, bill.id))
      } else if (change === 'open-draft') {
        await executor
          .update(bills)
          .set({ status: 'draft', sender: null, recipient: null })
          .where(eq(bills.id, bill.id))
      } else {
        throw new ORPCError('CONFLICT', {
          message: 'Dieser Wechsel des Status ist nicht möglich.'
        })
      }

      return requireBill(executor, bill.id)
    })
  )

export default status
