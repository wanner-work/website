import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { and, eq, isNull } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { entries } from '../../../database/schema'
import type Context from '../../../interfaces/Context'
import findEntries from '../../../methods/worktime/entries/findEntries'
import requireProject from '../../../methods/worktime/projects/requireProject'
import entrySchema from '../../../schemas/worktime/entrySchema'

const update = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update the running timer',
      description:
        'Change project, description or start time of the running timer of the current user.'
    })
  )
  .input(
    z.object({
      projectId: z.uuid().optional(),
      description: z.string().optional(),
      startedAt: z.date().optional().describe('Must be in the past.')
    })
  )
  .output(entrySchema)
  .handler(({ input, context }) =>
    database.transaction(async (executor) => {
      if (input.startedAt && input.startedAt > new Date()) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Der Start darf nicht in der Zukunft liegen.'
        })
      }

      if (input.projectId) {
        await requireProject(executor, input.projectId, { active: true })
      }

      const [row] = await executor
        .update(entries)
        .set(input)
        .where(
          and(eq(entries.userId, context.user.id), isNull(entries.endedAt))
        )
        .returning({ id: entries.id })

      if (!row) {
        throw new ORPCError('NOT_FOUND', { message: 'Kein Timer läuft.' })
      }

      const [running] = await findEntries(executor, { ids: [row.id] })

      return running!
    })
  )

export default update
