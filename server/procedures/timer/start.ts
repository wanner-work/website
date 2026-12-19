import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import * as z from 'zod'
import database from '../../database/database'
import { entries } from '../../database/schema'
import findEntries from '../../methods/entries/findEntries'
import stopTimer from '../../methods/entries/stopTimer'
import requireProject from '../../methods/projects/requireProject'
import entrySchema from '../../schemas/entrySchema'
import savedSchema from '../../schemas/savedSchema'

const start = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Start the timer',
      description:
        'Start tracking time on a project. Only one timer runs at a time: a running timer is stopped (rounded, split at midnight) first and returned as `stopped`.'
    })
  )
  .input(
    z.object({
      projectId: z.uuid(),
      description: z.string().optional().describe('What is being done.'),
      startedAt: z
        .date()
        .optional()
        .describe('Start in the past, e.g. when forgotten. Defaults to now.')
    })
  )
  .output(
    z.object({
      running: entrySchema,
      stopped: savedSchema
        .nullable()
        .describe('The timer that was stopped, if one was running.')
    })
  )
  .handler(({ input }) =>
    database.transaction(async (executor) => {
      const now = new Date()
      const startedAt = input.startedAt ?? now

      if (startedAt > now) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Der Start darf nicht in der Zukunft liegen.'
        })
      }

      await requireProject(executor, input.projectId, { active: true })

      const stopped = await stopTimer(executor)
      const [row] = await executor
        .insert(entries)
        .values({
          projectId: input.projectId,
          description: input.description ?? '',
          startedAt
        })
        .returning({ id: entries.id })
      const [running] = await findEntries(executor, { ids: [row!.id] })

      return { running: running!, stopped }
    })
  )

export default start
