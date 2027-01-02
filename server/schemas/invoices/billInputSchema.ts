import * as z from 'zod'
import daySchema from './daySchema'
import positionSchema from './positionSchema'

// What a person or an agent enters for an invoice.
const billInputSchema = z.object({
  kind: z
    .enum(['invoice', 'expenses'])
    .describe(
      '"invoice" for work or goods, "expenses" to get back money paid in advance for someone.'
    ),
  clientId: z.uuid().describe('Who gets the invoice, see clients_list.'),
  projectId: z
    .uuid()
    .nullable()
    .describe(
      'A project of the client (clients_projects_list), for the overview only. Never printed.'
    ),
  title: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .describe('What the invoice is about, printed below the number.'),
  text: z
    .string()
    .trim()
    .max(5000)
    .describe('Free text with paragraphs, printed above the lines.'),
  note: z.string().trim().max(2000).describe('Text below the total.'),
  issuedOn: daySchema,
  dueDays: z
    .number()
    .int()
    .min(0)
    .max(365)
    .describe('Payment period in days from the invoice date.'),
  positions: z.array(positionSchema).min(1).max(200)
})

export default billInputSchema
