import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import * as z from 'zod'
import database from '../../database/database'
import storeInterval from '../../methods/entries/storeInterval'
import requireProject from '../../methods/projects/requireProject'
import savedSchema from '../../schemas/savedSchema'

const create = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Log time manually',
      description:
        'Log a finished block of time on a project. The duration is rounded with the rounding setting and split at midnight (Europe/Zurich). Overlapping entries are returned as a warning; tell the user about them.'
    })
  )
  .input(
    z.object({
      projectId: z.uuid(),
      description: z.string().optional().describe('What was done.'),
      startedAt: z.date().describe('Start, ISO date-time.'),
      endedAt: z.date().describe('End, ISO date-time, after the start.')
    })
  )
  .output(savedSchema)
  .handler(async ({ input }) => {
    if (input.endedAt <= input.startedAt) {
      throw new ORPCError('BAD_REQUEST', {
        message: 'Das Ende muss nach dem Start liegen.'
      })
    }

    return database.transaction(async (executor) => {
      await requireProject(executor, input.projectId)

      const stored = await storeInterval(executor, {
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
