import * as z from 'zod'
import isIban from '@/methods/invoices/iban/isIban'
import normalizeIban from '@/methods/invoices/iban/normalizeIban'
import addressSchema from '../clients/addressSchema'

// The settings of the app. Everything may be empty until the first invoice
// is issued.
const senderSchema = addressSchema.extend({
  name: z
    .union([z.literal(''), addressSchema.shape.name])
    .describe('Account holder, as the bank knows the name.'),
  email: z.string().trim(),
  website: z.string().trim(),
  iban: z
    .string()
    .overwrite(normalizeIban)
    .refine((iban) => iban === '' || isIban(iban), {
      message: 'Not a valid Swiss IBAN (a QR-IBAN is not supported).'
    })
    .describe('Swiss or Liechtenstein IBAN the money goes to, no QR-IBAN.'),
  dueDays: z
    .number()
    .int()
    .min(0)
    .max(365)
    .describe('Default payment period of new invoices in days.')
})

export default senderSchema
