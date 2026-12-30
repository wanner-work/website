import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { sets } from '../../../database/schema'
import type Context from '../../../interfaces/Context'
import getChallengeState from '../../../methods/pushups/getChallengeState'
import requireOpenDay from '../../../methods/pushups/requireOpenDay'
import challengeSchema from '../../../schemas/pushups/challengeSchema'

const remove = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'DELETE',
      summary: 'Delete a set of push-ups',
      description:
        'Delete one of your sets of today or yesterday, e.g. a typo. Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .input(z.object({ id: z.uuid() }))
  .output(challengeSchema)
  .handler(({ input, context }) =>
    database.transaction(async (executor) => {
      const [set] = await executor
        .select({ id: sets.id, day: sets.day, challengeId: sets.challengeId })
        .from(sets)
        .where(eq(sets.id, input.id))

      if (!set) {
        throw new ORPCError('NOT_FOUND', { message: 'Satz nicht gefunden.' })
      }

      const { challenge } = await requireOpenDay(
        executor,
        context.user.id,
        set.day
      )

      if (set.challengeId !== challenge.id) {
        throw new ORPCError('NOT_FOUND', { message: 'Satz nicht gefunden.' })
      }

      await executor.delete(sets).where(eq(sets.id, set.id))

      return getChallengeState(executor, challenge)
    })
  )

export default remove
