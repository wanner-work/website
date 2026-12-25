import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import type Context from '../../../interfaces/Context'
import requireUser from '../../../methods/auth/requireUser'
import storeInterval from '../../../methods/worktime/entries/storeInterval'
import requireProject from '../../../methods/worktime/projects/requireProject'
import savedSchema from '../../../schemas/worktime/savedSchema'

const create = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'POST',
      summary: 'Log time manually',
      description:
        'Log a finished block of time on a project, for the current user or another one (userId). The duration is rounded with the rounding setting and split at midnight (Europe/Zurich). Overlapping entries of the same user are returned as a warning; tell the user about them.'
    })
  )
  .input(
    z.object({
      projectId: z.uuid(),
      userId: z
        .string()
        .optional()
        .describe('Who worked the time (see users_list). Defaults to you.'),
      description: z.string().optional().describe('What was done.'),
      startedAt: z.date().describe('Start, ISO date-time.'),
      endedAt: z.date().describe('End, ISO date-time, after the start.')
    })
  )
  .output(savedSchema)
  .handler(async ({ input, context }) => {
    if (input.endedAt <= input.startedAt) {
      throw new ORPCError('BAD_REQUEST', {
        message: 'Das Ende muss nach dem Start liegen.'
      })
    }

    return database.transaction(async (executor) => {
      await requireProject(executor, input.projectId)

      const userId = input.userId ?? context.user.id

      if (input.userId) {
        await requireUser(executor, input.userId)
      }

      const stored = await storeInterval(executor, {
        userId,
        projectId: input.projectId,
        description: input.description ?? '',
        startedAt: input.startedAt,
        endedAt: input.endedAt
      })

      if (!stored) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Nach dem Runden bleibt keine Zeit übrig.'
        })
      }

      return stored
    })
  })

export default create
