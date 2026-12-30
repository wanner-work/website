import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import PUSHUPS from '@/constants/pushups/PUSHUPS'
import getDayKey from '@/methods/pushups/days/getDayKey'
import database from '../../../database/database'
import { challenges } from '../../../database/schema'
import type Context from '../../../interfaces/Context'
import closeChallenge from '../../../methods/pushups/closeChallenge'
import findLatestChallenge from '../../../methods/pushups/findLatestChallenge'
import findRunningChallenge from '../../../methods/pushups/findRunningChallenge'
import getChallengeState from '../../../methods/pushups/getChallengeState'
import challengeSchema from '../../../schemas/pushups/challengeSchema'

const start = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'POST',
      summary: 'Start a push-up challenge',
      description:
        'Start a new challenge for yourself with today as day 1. A running one is ended first: ask before replacing a running challenge.'
    })
  )
  .input(
    z.object({
      startCount: z
        .int()
        .min(1)
        .max(PUSHUPS.maxStart)
        .default(PUSHUPS.defaultStart)
        .describe('Push-ups on day 1; every following day asks one more.')
    })
  )
  .output(challengeSchema)
  .handler(({ input, context }) =>
    database.transaction(async (executor) => {
      const running = await findRunningChallenge(executor, context.user.id)

      if (running) {
        await closeChallenge(executor, running)
      }

      await executor.insert(challenges).values({
        userId: context.user.id,
        startCount: input.startCount,
        startedOn: getDayKey(new Date())
      })

      const challenge = await findLatestChallenge(executor, context.user.id)

      return getChallengeState(executor, challenge!)
    })
  )

export default start
