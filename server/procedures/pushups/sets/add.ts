import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import PUSHUPS from '@/constants/pushups/PUSHUPS'
import database from '../../../database/database'
import { sets } from '../../../database/schema'
import type Context from '../../../interfaces/Context'
import getChallengeState from '../../../methods/pushups/getChallengeState'
import requireOpenDay from '../../../methods/pushups/requireOpenDay'
import challengeSchema from '../../../schemas/pushups/challengeSchema'

const add = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'POST',
      summary: 'Log a set of push-ups',
      description:
        'Log push-ups done at once in your running challenge. The sets of a day add up; more than the target counts towards the total. Today by default, yesterday while it is still open.'
    })
  )
  .input(
    z.object({
      count: z.int().min(1).max(PUSHUPS.maxSet),
      day: z.iso
        .date()
        .optional()
        .describe('yyyy-MM-dd, today or yesterday. Defaults to today.')
    })
  )
  .output(challengeSchema)
  .handler(({ input, context }) =>
    database.transaction(async (executor) => {
      const { challenge, day } = await requireOpenDay(
        executor,
        context.user.id,
        input.day
      )

      await executor
        .insert(sets)
        .values({ challengeId: challenge.id, day: day.day, count: input.count })

      return getChallengeState(executor, challenge)
    })
  )

export default add
