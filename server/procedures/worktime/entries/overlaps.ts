import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import type Context from '../../../interfaces/Context'
import findEntries from '../../../methods/worktime/entries/findEntries'
import entrySchema from '../../../schemas/worktime/entrySchema'

const overlaps = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'GET',
      summary: 'Find overlapping entries',
      description:
        'Return the entries of a user that overlap a period, to check before logging time.'
    })
  )
  .input(
    z.object({
      startedAt: z.date(),
      endedAt: z.date(),
      excludeId: z
        .uuid()
        .optional()
        .describe('Ignore this entry, e.g. the one being edited.'),
      userId: z
        .string()
        .optional()
        .describe('Whose entries. Defaults to the current user.')
    })
  )
  .output(z.array(entrySchema))
  .handler(({ input, context }) =>
    input.endedAt <= input.startedAt
      ? []
      : findEntries(database, {
          from: input.startedAt,
          to: input.endedAt,
          excludeIds: input.excludeId ? [input.excludeId] : undefined,
          userIds: [input.userId ?? context.user.id]
        })
  )

export default overlaps
