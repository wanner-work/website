import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../database/database'
import findEntries from '../../methods/entries/findEntries'
import entrySchema from '../../schemas/entrySchema'
import filterSchema from '../../schemas/filterSchema'

const list = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'List time entries',
      description:
        'List time entries, newest first, optionally limited to a period, clients, projects or a search text. Includes the running timer.'
    })
  )
  .input(
    filterSchema.partial({ from: true, to: true }).extend({
      search: z
        .string()
        .optional()
        .describe('Matches description, project or client name.'),
      limit: z.number().int().min(1).max(1000).optional()
    })
  )
  .output(z.array(entrySchema))
  .handler(({ input }) => findEntries(database, input))

export default list
