import * as z from 'zod'
import daySchema from './daySchema'
import setSchema from './setSchema'

const challengeSchema = z.object({
  id: z.uuid(),
  user: z.object({ id: z.string(), name: z.string() }),
  startCount: z.int().describe('Push-ups on day 1; every day asks one more.'),
  startedOn: z.string().describe('Day 1, yyyy-MM-dd.'),
  status: z
    .enum(['running', 'missed', 'ended'])
    .describe(
      '`missed`: a day was not completed in time and the challenge is over. `ended`: ended by hand.'
    ),
  endedOn: z
    .string()
    .nullable()
    .describe('The missed day or the day it was ended.'),
  total: z.int().describe('All push-ups of the challenge.'),
  daysDone: z.int().describe('Completed days.'),
  days: z
    .array(daySchema)
    .describe('Every day from day 1 to today (or to the end).'),
  open: z
    .array(z.string())
    .describe(
      'Days that can still be written: today and, while it lasts, yesterday.'
    ),
  sets: z.array(setSchema).describe('The sets of the open days, oldest first.')
})

export default challengeSchema
