import * as z from 'zod'
import colorSchema from './colorSchema'

const entrySchema = z.object({
  id: z.uuid(),
  description: z.string(),
  startedAt: z.date(),
  endedAt: z.date().nullable().describe('Null while the timer is running.'),
  seconds: z
    .number()
    .int()
    .describe('Duration in seconds, up to now for the running timer.'),
  project: z.object({ id: z.uuid(), name: z.string(), color: colorSchema }),
  client: z.object({ id: z.uuid(), name: z.string() }),
  user: z
    .object({ id: z.string(), name: z.string() })
    .nullable()
    .describe('Who worked the time.')
})

export default entrySchema
