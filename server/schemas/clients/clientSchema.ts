import * as z from 'zod'

const clientSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  street: z.string(),
  houseNumber: z.string(),
  postalCode: z.string(),
  city: z.string(),
  country: z.string().describe('ISO 3166-1 alpha-2 country code, e.g. CH.'),
  archivedAt: z.date().nullable(),
  createdAt: z.date(),
  removable: z
    .boolean()
    .describe('False while projects or invoices belong to the client.')
})

export default clientSchema
