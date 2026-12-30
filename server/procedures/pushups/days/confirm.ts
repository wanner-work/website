import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import { sets } from '../../../database/schema'
import type Context from '../../../interfaces/Context'
import getChallengeState from '../../../methods/pushups/getChallengeState'
import requireOpenDay from '../../../methods/pushups/requireOpenDay'
import challengeSchema from '../../../schemas/pushups/challengeSchema'

const confirm = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'POST',
      summary: 'Confirm a day of push-ups',
      description:
        'Mark a day of your running challenge as done: what is missing to its target is logged as one set. Nothing changes when the day is complete already.'
    })
  )
  .input(
    z.object({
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
      const rest = day.target - day.done

      if (rest > 0) {
        await executor
          .insert(sets)
          .values({ challengeId: challenge.id, day: day.day, count: rest })
      }

      return getChallengeState(executor, challenge)
    })
  )

export default confirm
