import * as z from 'zod'
import colorSchema from '../clients/colorSchema'

const share = {
  seconds: z.number().int(),
  share: z.number().describe('Share of the total, 0 to 1.')
}

const summarySchema = z.object({
  from: z.date(),
  to: z.date(),
  seconds: z.number().int().describe('Total tracked seconds in the period.'),
  entryCount: z.number().int(),
  activeDays: z.number().int().describe('Days with at least one entry.'),
  projects: z.array(
    z.object({
      id: z.uuid(),
      name: z.string(),
      color: colorSchema,
      clientName: z.string(),
      ...share
    })
  ),
  clients: z.array(z.object({ id: z.uuid(), name: z.string(), ...share })),
  series: z
    .array(z.object({ start: z.date(), seconds: z.number().int() }))
    .describe('Tracked seconds per bucket, one item per bucket.')
})

export default summarySchema
