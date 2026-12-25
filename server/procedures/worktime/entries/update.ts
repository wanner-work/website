import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { entries } from '../../../database/schema'
import requireUser from '../../../methods/auth/requireUser'
import storeInterval from '../../../methods/worktime/entries/storeInterval'
import requireProject from '../../../methods/worktime/projects/requireProject'
import savedSchema from '../../../schemas/worktime/savedSchema'

const update = os
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update a time entry',
      description:
        'Change project, user, description or times of a finished entry of any user. Times are rounded and split at midnight again. For the running timer use worktime_timer_update.'
    })
  )
  .input(
    z.object({
      id: z.uuid(),
      projectId: z.uuid().optional(),
      userId: z
        .string()
        .optional()
        .describe('Move the entry to this user (see users_list).'),
      description: z.string().optional(),
      startedAt: z.date().optional(),
      endedAt: z.date().optional()
    })
  )
  .output(savedSchema)
  .handler(({ input }) =>
    database.transaction(async (executor) => {
      const [entry] = await executor
        .select()
        .from(entries)
        .where(eq(entries.id, input.id))

      if (!entry) {
        throw new ORPCError('NOT_FOUND', { message: 'Eintrag nicht gefunden.' })
      }

      if (!entry.endedAt) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Der laufende Timer wird über den Timer bearbeitet.'
        })
      }

      const projectId = input.projectId ?? entry.projectId
      const startedAt = input.startedAt ?? entry.startedAt
      const endedAt = input.endedAt ?? entry.endedAt

      if (endedAt <= startedAt) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Das Ende muss nach dem Start liegen.'
        })
      }

      await requireProject(executor, projectId)

      if (input.userId && input.userId !== entry.userId) {
        await requireUser(executor, input.userId)
      }

      const stored = await storeInterval(executor, {
        id: entry.id,
        userId: input.userId ?? entry.userId,
        projectId,
        description: input.description ?? entry.description,
        startedAt,
        endedAt
      })

      if (!stored) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Nach dem Runden bleibt keine Zeit übrig.'
        })
      }

      return stored
    })
  )

export default update
