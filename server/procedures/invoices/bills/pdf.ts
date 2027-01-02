import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import requireBill from '../../../methods/invoices/bills/requireBill'
import renderBill from '../../../methods/invoices/pdf/renderBill'
import getInvoiceSettings from '../../../methods/invoices/settings/getInvoiceSettings'
import slugify from '../../../methods/text/slugify'

const pdf = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'Create the PDF of an invoice',
      description:
        'Render an invoice as PDF (wanner.work) with the payment part and receipt of a Swiss QR-bill. A draft is marked as such and has no payment part.'
    })
  )
  .input(z.object({ id: z.uuid() }))
  .output(z.file())
  .handler(async ({ input }) => {
    const bill = await requireBill(database, input.id)
    const sender = bill.sender ?? (await getInvoiceSettings(database))
    const bytes = await renderBill({ bill, sender })
    const name = [
      bill.kind === 'expenses' ? 'auslagen' : 'rechnung',
      bill.status === 'draft' ? 'entwurf' : bill.number,
      slugify(bill.recipient.name)
    ]
      .filter(Boolean)
      .join('-')

    return new File([new Uint8Array(bytes)], `${name}.pdf`, {
      type: 'application/pdf'
    })
  })

export default pdf
