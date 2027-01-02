import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import getToday from '@/methods/invoices/days/getToday'
import database from '../../../database/database'
import { bills } from '../../../database/schema'
import requireBill from '../../../methods/invoices/bills/requireBill'
import storePositions from '../../../methods/invoices/bills/storePositions'
import billSchema from '../../../schemas/invoices/billSchema'

const duplicate = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Duplicate an invoice',
      description: 'Copy an invoice into a new draft dated today.'
    })
  )
  .input(z.object({ id: z.uuid() }))
  .output(billSchema)
  .handler(({ input }) =>
    database.transaction(async (executor) => {
      const source = await requireBill(executor, input.id)
      const [row] = await executor
        .insert(bills)
        .values({
          kind: source.kind,
          clientId: source.clientId,
          projectId: source.projectId,
          title: source.title,
          text: source.text,
          note: source.note,
          issuedOn: getToday(),
          dueDays: source.dueDays
        })
        .returning({ id: bills.id })

      await storePositions(executor, row!.id, source.positions)

      return requireBill(executor, row!.id)
    })
  )

export default duplicate
