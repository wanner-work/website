import * as z from 'zod'

const daySchema = z.object({
  day: z.string().describe('The day, yyyy-MM-dd in Europe/Zurich.'),
  number: z.int().describe('Day of the challenge, starting at 1.'),
  target: z.int().describe('Push-ups this day asks for.'),
  done: z.int().describe('Push-ups logged on this day.'),
  complete: z.boolean()
})

export default daySchema
