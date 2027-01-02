import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import database from '../../../database/database'
import { invoiceSettings } from '../../../database/schema'
import getInvoiceSettings from '../../../methods/invoices/settings/getInvoiceSettings'
import senderSchema from '../../../schemas/invoices/senderSchema'

const update = os
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update invoice settings',
      description:
        'Change the sender, the IBAN or the default payment period. Issued invoices keep the sender and IBAN they were issued with. Ask the user before changing the IBAN.'
    })
  )
  .input(senderSchema.partial())
  .output(senderSchema)
  .handler(async ({ input }) => {
    await getInvoiceSettings(database)

    if (Object.values(input).some((value) => value !== undefined)) {
      await database
        .update(invoiceSettings)
        .set(input)
        .where(eq(invoiceSettings.id, 1))
    }

    return getInvoiceSettings(database)
  })

export default update
