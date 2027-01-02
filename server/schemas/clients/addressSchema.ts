import * as z from 'zod'
import toBillText from '../../methods/text/toBillText'

// Limits and characters of the Swiss QR-bill (version 2.4): Latin letters
// with accents, no other scripts or emoji.
const CHARACTERS = /^[\u0020-\u007E\u00A0-\u017F\u0218-\u021B\u20AC]*$/

// A postal address. Everything but the name may stay empty; an invoice asks
// for postal code and city when it is issued.
const addressSchema = z.object({
  name: z
    .string()
    .trim()
    .overwrite(toBillText)
    .min(1)
    .max(70)
    .regex(CHARACTERS)
    .describe('Full name or company.'),
  street: z
    .string()
    .trim()
    .overwrite(toBillText)
    .max(70)
    .regex(CHARACTERS)
    .describe('Street without the house number, or the P.O. box.'),
  houseNumber: z
    .string()
    .trim()
    .overwrite(toBillText)
    .max(16)
    .regex(CHARACTERS),
  postalCode: z
    .string()
    .trim()
    .overwrite(toBillText)
    .max(16)
    .regex(CHARACTERS)
    .describe('Postal code without a country prefix.'),
  city: z.string().trim().overwrite(toBillText).max(35).regex(CHARACTERS),
  country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .describe('ISO 3166-1 alpha-2 country code, e.g. CH.')
})

export default addressSchema
