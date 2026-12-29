import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import findEntryBounds from '../../../methods/worktime/entries/findEntryBounds'

const bounds = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'Find the start and end of tracked time',
      description:
        'Earliest and latest start of tracked time matching the given clients, projects or users, ignoring any period. Use it to compute an all-time range, e.g. from the month of the first entry to the current month. Returns null when no entry matches.'
    })
  )
  .input(
    z.object({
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
  )
  .output(
    z
      .object({
        first: z.date().describe('Start of the earliest matching entry.'),
        last: z.date().describe('Start of the latest matching entry.')
      })
      .nullable()
      .describe('Null when no entry matches the filters.')
  )
  .handler(({ input }) => findEntryBounds(database, input))

export default bounds
