import * as z from 'zod'

const setSchema = z.object({
  id: z.uuid(),
  day: z.string().describe('The day it counts for, yyyy-MM-dd.'),
  count: z.int(),
  createdAt: z.date()
})

export default setSchema
