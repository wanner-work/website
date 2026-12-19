import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../database/database'
import findEntries from '../../methods/entries/findEntries'
import entrySchema from '../../schemas/entrySchema'

const overlaps = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'Find overlapping entries',
      description:
        'Return the entries that overlap a period, to check before logging time.'
    })
  )
  .input(
    z.object({
      startedAt: z.date(),
      endedAt: z.date(),
      excludeId: z
        .uuid()
        .optional()
        .describe('Ignore this entry, e.g. the one being edited.')
    })
  )
  .output(z.array(entrySchema))
  .handler(({ input }) =>
    input.endedAt <= input.startedAt
      ? []
      : findEntries(database, {
          from: input.startedAt,
          to: input.endedAt,
          excludeIds: input.excludeId ? [input.excludeId] : undefined
        })
  )

export default overlaps
