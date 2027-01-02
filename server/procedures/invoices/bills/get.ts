import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import requireBill from '../../../methods/invoices/bills/requireBill'
import billSchema from '../../../schemas/invoices/billSchema'

const get = os
  .meta(openapi({ method: 'GET', summary: 'Get an invoice' }))
  .input(z.object({ id: z.uuid() }))
  .output(billSchema)
  .handler(({ input }) => requireBill(database, input.id))

export default get
