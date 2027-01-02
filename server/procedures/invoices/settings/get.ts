import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import database from '../../../database/database'
import getInvoiceSettings from '../../../methods/invoices/settings/getInvoiceSettings'
import senderSchema from '../../../schemas/invoices/senderSchema'

const get = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'Get invoice settings',
      description:
        'Sender and IBAN of the invoices and the default payment period.'
    })
  )
  .output(senderSchema)
  .handler(() => getInvoiceSettings(database))

export default get
