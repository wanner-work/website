import * as z from 'zod'
import clientSchema from '../clients/clientSchema'
import billInputSchema from './billInputSchema'
import daySchema from './daySchema'
import positionSchema from './positionSchema'

const billSchema = billInputSchema.extend({
  id: z.uuid(),
  status: z.enum(['draft', 'open', 'paid']),
  number: z
    .string()
    .nullable()
    .describe('Given when the invoice is issued for the first time.'),
  recipient: clientSchema
    .pick({
      name: true,
      street: true,
      houseNumber: true,
      postalCode: true,
      city: true,
      country: true
    })
    .describe('The client as printed. An issued invoice keeps it.'),
  project: z.object({ id: z.uuid(), name: z.string() }).nullable(),
  dueOn: daySchema,
  overdue: z.boolean(),
  paidOn: daySchema.nullable(),
  positions: z.array(
    positionSchema.extend({
      id: z.uuid(),
      total: z.number().describe('Quantity times price in CHF.')
    })
  ),
  total: z.number().describe('Total in CHF.'),
  createdAt: z.date()
})

export default billSchema
