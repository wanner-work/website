import * as z from 'zod'

const settingsSchema = z.object({
  roundingMinutes: z
    .union([z.literal(0), z.literal(5), z.literal(10), z.literal(15)])
    .describe('Round durations to this many minutes, 0 turns rounding off.'),
  roundingMode: z
    .enum(['nearest', 'up', 'down'])
    .describe('How durations are rounded.'),
  senderName: z.string().describe('Sender name on PDF reports.'),
  senderAddress: z.string().describe('Sender address on PDF reports.'),
  senderEmail: z.string(),
  senderWebsite: z.string()
})

export default settingsSchema
