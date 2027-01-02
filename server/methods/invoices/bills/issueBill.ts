import { ORPCError } from '@orpc/server'
import { eq } from 'drizzle-orm'
import isAddressComplete from '@/methods/clients/isAddressComplete'
import { bills } from '../../../database/schema'
import addressSchema from '../../../schemas/clients/addressSchema'
import type Executor from '../../../types/Executor'
import type Bill from '../../../types/invoices/Bill'
import getInvoiceSettings from '../settings/getInvoiceSettings'
import createNumber from './createNumber'

// Issues a draft: gives it a number and freezes sender and recipient.
export default async function issueBill(executor: Executor, bill: Bill) {
  const settings = await getInvoiceSettings(executor, true)
  const sender = {
    name: settings.name,
    street: settings.street,
    houseNumber: settings.houseNumber,
    postalCode: settings.postalCode,
    city: settings.city,
    country: settings.country,
    email: settings.email,
    website: settings.website,
    iban: settings.iban
  }

  if (!sender.name || !sender.postalCode || !sender.city || !sender.iban) {
    throw new ORPCError('CONFLICT', {
      message:
        'Name, Adresse und IBAN des Absenders fehlen in den Einstellungen.'
    })
  }

  // Names stored before the rules of the QR-bill applied may break them.
  const recipient = addressSchema.safeParse(bill.recipient)

  if (!recipient.success || !isAddressComplete(recipient.data)) {
    throw new ORPCError('CONFLICT', {
      message:
        'Die Adresse des Kunden ist unvollständig oder enthält Zeichen, die auf einer QR-Rechnung nicht erlaubt sind. Ergänze sie in Clients.'
    })
  }

  if (bill.total <= 0 || bill.total > 999_999_999.99) {
    throw new ORPCError('CONFLICT', {
      message: 'Das Total muss grösser als null sein.'
    })
  }

  await executor
    .update(bills)
    .set({
      status: 'open',
      number: bill.number ?? (await createNumber(executor, bill.issuedOn)),
      sender,
      recipient: recipient.data
    })
    .where(eq(bills.id, bill.id))
}
