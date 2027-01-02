import * as z from 'zod'

const daySchema = z.iso
  .date()
  .describe('Calendar day in Europe/Zurich, yyyy-MM-dd.')

export default daySchema
