import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import type Context from '../../../interfaces/Context'
import findLatestChallenge from '../../../methods/pushups/findLatestChallenge'
import getChallengeState from '../../../methods/pushups/getChallengeState'
import challengeSchema from '../../../schemas/pushups/challengeSchema'

const get = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'GET',
      summary: 'Get a push-up challenge',
      description:
        'The latest push-up challenge of a person (yours unless `userId` is given): every day with its target and what was done, the total, the open days and their sets. Null when the person never started one.'
    })
  )
  .input(
    z.object({
      userId: z
        .string()
        .optional()
        .describe('Another person, from users_list. Defaults to you.')
    })
  )
  .output(challengeSchema.nullable())
  .handler(async ({ input, context }) => {
    const challenge = await findLatestChallenge(
      database,
      input.userId ?? context.user.id
    )

    return challenge ? getChallengeState(database, challenge) : null
  })

export default get
