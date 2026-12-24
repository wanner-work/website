import * as z from 'zod'

const clientSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  address: z.string().describe('Postal address, one line per row.'),
  archivedAt: z.date().nullable(),
  createdAt: z.date(),
  projectCount: z.number().int().describe('Number of projects of the client.')
})

export default clientSchema
