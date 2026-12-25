import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import * as z from 'zod'
import formatDate from '@/methods/worktime/format/formatDate'
import database from '../../../database/database'
import slugify from '../../../methods/text/slugify'
import findClients from '../../../methods/worktime/clients/findClients'
import findEntries from '../../../methods/worktime/entries/findEntries'
import renderReport from '../../../methods/worktime/reports/renderReport'
import summarize from '../../../methods/worktime/reports/summarize'
import getSettings from '../../../methods/worktime/settings/getSettings'

const pdf = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'Create a PDF report',
      description:
        'Render a branded PDF time report (wanner.work) for a period, usually one client and one month: sender, client address, totals per project and every entry grouped by day, with the person who worked it. The running timer is left out.'
    })
  )
  .input(
    z.object({
      from: z.date().describe('Start of the period (inclusive).'),
      to: z.date().describe('End of the period (exclusive).'),
      clientId: z
        .uuid()
        .optional()
        .describe('Report for this client, with its address. Omit for all.'),
      projectIds: z.array(z.uuid()).optional(),
      userIds: z
        .array(z.string())
        .optional()
        .describe('Only entries of these users (see users_list). Omit for all.')
    })
  )
  .output(z.file())
  .handler(async ({ input }) => {
    const [client] = input.clientId
      ? await findClients(database, {
          ids: [input.clientId],
          includeArchived: true
        })
      : [null]

    if (client === undefined) {
      throw new ORPCError('NOT_FOUND', { message: 'Kunde nicht gefunden.' })
    }

    const entries = (
      await findEntries(database, {
        from: input.from,
        to: input.to,
        clientIds: input.clientId ? [input.clientId] : undefined,
        projectIds: input.projectIds,
        userIds: input.userIds
      })
    )
      .filter((entry) => entry.endedAt)
      .reverse()
    const people = [...new Set(entries.map((entry) => entry.user.name))]
    const bytes = await renderReport({
      settings: await getSettings(database),
      client,
      summary: summarize(entries, { ...input, bucket: 'day' }),
      entries,
      people,
      createdAt: new Date()
    })
    const name = [
      'stundenrapport',
      client && slugify(client.name),
      input.userIds?.length === 1 && people[0] && slugify(people[0]),
      formatDate(input.from, 'yyyy-MM-dd'),
      formatDate(input.to.getTime() - 1, 'yyyy-MM-dd')
    ]
      .filter(Boolean)
      .join('-')

    return new File([new Uint8Array(bytes)], `${name}.pdf`, {
      type: 'application/pdf'
    })
  })

export default pdf
