import * as z from 'zod'
import colorSchema from './colorSchema'

const projectSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  color: colorSchema,
  archivedAt: z.date().nullable(),
  createdAt: z.date(),
  client: z.object({ id: z.uuid(), name: z.string() }),
  entryCount: z.number().int().describe('Number of time entries.')
})

export default projectSchema
