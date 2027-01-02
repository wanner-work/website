import * as z from 'zod'

const positionSchema = z.object({
  period: z
    .string()
    .trim()
    .max(40)
    .default('')
    .describe(
      'What time the line is for, as printed, e.g. "2024" or "Jan.–März 2026". Use it for expenses of several years, one line per year.'
    ),
  description: z.string().trim().min(1).max(500),
  quantity: z
    .number()
    .positive()
    .max(100_000)
    .multipleOf(0.001)
    .default(1)
    .describe('Up to three decimals.'),
  unit: z
    .string()
    .trim()
    .max(20)
    .default('')
    .describe('Unit as printed in German, e.g. "Std." or "Stk.".'),
  unitPrice: z
    .number()
    .min(-1_000_000)
    .max(1_000_000)
    .multipleOf(0.01)
    .describe('Price per unit in CHF (francs). Negative for a discount.')
})

export default positionSchema
