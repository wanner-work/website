import * as z from 'zod'

const filterSchema = z.object({
  from: z.date().describe('Start of the period (inclusive), ISO date-time.'),
  to: z.date().describe('End of the period (exclusive), ISO date-time.'),
  clientIds: z
    .array(z.uuid())
    .optional()
    .describe('Only these clients. Omit for all.'),
  projectIds: z
    .array(z.uuid())
    .optional()
    .describe('Only these projects. Omit for all.'),
  userIds: z
    .array(z.string())
    .optional()
    .describe('Only entries of these users (see users_list). Omit for all.')
})

export default filterSchema
