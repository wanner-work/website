import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import getToday from '@/methods/invoices/days/getToday'
import database from '../../../database/database'
import { bills } from '../../../database/schema'
import requireBill from '../../../methods/invoices/bills/requireBill'
import requireTarget from '../../../methods/invoices/bills/requireTarget'
import storePositions from '../../../methods/invoices/bills/storePositions'
import getInvoiceSettings from '../../../methods/invoices/settings/getInvoiceSettings'
import billInputSchema from '../../../schemas/invoices/billInputSchema'
import billSchema from '../../../schemas/invoices/billSchema'

const create = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Create an invoice draft',
      description:
        'Create a draft. It has no number and no payment part yet: issue it with invoices_bills_status, then render it with invoices_bills_pdf. The date defaults to today and the payment period to the settings.'
    })
  )
  .input(
    billInputSchema.partial({
      kind: true,
      projectId: true,
      text: true,
      note: true,
      issuedOn: true,
      dueDays: true
    })
  )
  .output(billSchema)
  .handler(({ input }) =>
    database.transaction(async (executor) => {
      const { positions, ...values } = input

      await requireTarget(executor, input.clientId, input.projectId ?? null)

      const settings = await getInvoiceSettings(executor)
      const [row] = await executor
        .insert(bills)
        .values({
          ...values,
          issuedOn: input.issuedOn ?? getToday(),
          dueDays: input.dueDays ?? settings.dueDays
        })
        .returning({ id: bills.id })

      await storePositions(executor, row!.id, positions)

      return requireBill(executor, row!.id)
    })
  )

export default create
