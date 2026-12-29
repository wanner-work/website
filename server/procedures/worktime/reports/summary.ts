import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import findEntries from '../../../methods/worktime/entries/findEntries'
import summarize from '../../../methods/worktime/reports/summarize'
import filterSchema from '../../../schemas/worktime/filterSchema'
import summarySchema from '../../../schemas/worktime/summarySchema'

const summary = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'Summarise tracked time',
      description:
        'Total tracked time in a period, split by project, by client and into a time series (hour, day, month or year buckets in Europe/Zurich). Use it to answer questions like "how much did I work for X last month".'
    })
  )
  .input(
    filterSchema.extend({
      bucket: z
        .enum(['hour', 'day', 'month', 'year'])
        .optional()
        .describe('Size of one series item. Defaults to day.')
    })
  )
  .output(summarySchema)
  .handler(async ({ input }) => {
    const entries = await findEntries(database, input)

    return summarize(entries, {
      from: input.from,
      to: input.to,
      bucket: input.bucket ?? 'day'
    })
  })

export default summary
