import * as z from 'zod'
import entrySchema from './entrySchema'

// The result of every write that stores time: the stored entries (more than
// one when it was split at midnight) and the entries it overlaps.
const savedSchema = z.object({
  entries: z.array(entrySchema),
  overlaps: z
    .array(entrySchema)
    .describe('Other entries that overlap the saved time. Saved anyway.'),
  discarded: z
    .boolean()
    .describe('True when the time rounded to zero and nothing was saved.')
})

export default savedSchema
