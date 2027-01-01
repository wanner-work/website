import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { and, eq } from 'drizzle-orm'
import * as z from 'zod'
import getDayKey from '@/methods/pushups/days/getDayKey'
import database from '../../../database/database'
import { challenges, reactions } from '../../../database/schema'
import type Context from '../../../interfaces/Context'
import getChallengeState from '../../../methods/pushups/getChallengeState'
import selectChallenges from '../../../methods/pushups/selectChallenges'
import reactionKindSchema from '../../../schemas/pushups/reactionKindSchema'

const set = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'PUT',
      summary: 'Set your reaction to a friend’s push-up day',
      description:
        'Set or replace your reaction to today on another person’s running challenge. Pass null to take it back. Use the challenge ID from pushups_challenge_list.'
    })
  )
  .input(
    z.object({
      challengeId: z.uuid(),
      day: z.iso.date().describe('Today in Europe/Zurich (yyyy-MM-dd).'),
      kind: reactionKindSchema.nullable()
    })
  )
  .output(z.object({ kind: reactionKindSchema.nullable() }))
  .handler(({ input, context }) =>
    database.transaction(async (executor) => {
      const { challengeId, day, kind } = input
      const userId = context.user.id
      // Serialize with writes that end this challenge.
      await executor
        .select({ id: challenges.id })
        .from(challenges)
        .where(eq(challenges.id, challengeId))
        .for('share')
      const [challenge] = await selectChallenges(executor).where(
        eq(challenges.id, challengeId)
      )
      const now = new Date()

      if (!challenge) {
        throw new ORPCError('NOT_FOUND', {
          message: 'Challenge nicht gefunden.'
        })
      }

      if (challenge.userId === userId || day !== getDayKey(now)) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Reaktionen sind nur heute und für andere Personen möglich.'
        })
      }

      const state = await getChallengeState(executor, challenge, now)

      if (state.status !== 'running' || !state.open.includes(day)) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Die Challenge läuft nicht.'
        })
      }

      if (kind === null) {
        await executor
          .delete(reactions)
          .where(
            and(
              eq(reactions.challengeId, challengeId),
              eq(reactions.day, day),
              eq(reactions.userId, userId)
            )
          )
      } else {
        await executor
          .insert(reactions)
          .values({ challengeId, day, userId, kind })
          .onConflictDoUpdate({
            target: [reactions.challengeId, reactions.day, reactions.userId],
            set: { kind }
          })
      }

      return { kind }
    })
  )

export default set
