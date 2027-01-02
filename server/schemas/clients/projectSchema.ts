import * as z from 'zod'
import colorSchema from './colorSchema'

const projectSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  color: colorSchema,
  archivedAt: z.date().nullable(),
  createdAt: z.date(),
  client: z.object({ id: z.uuid(), name: z.string() }),
  removable: z
    .boolean()
    .describe('False while time entries or invoices belong to the project.')
})

export default projectSchema
