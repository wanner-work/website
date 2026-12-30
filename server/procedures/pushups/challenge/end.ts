import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import database from '../../../database/database'
import type Context from '../../../interfaces/Context'
import closeChallenge from '../../../methods/pushups/closeChallenge'
import findLatestChallenge from '../../../methods/pushups/findLatestChallenge'
import findRunningChallenge from '../../../methods/pushups/findRunningChallenge'
import getChallengeState from '../../../methods/pushups/getChallengeState'
import challengeSchema from '../../../schemas/pushups/challengeSchema'

const end = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'POST',
      summary: 'End your push-up challenge',
      description:
        'End your running challenge for good; it cannot be resumed. Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .output(challengeSchema)
  .handler(({ context }) =>
    database.transaction(async (executor) => {
      const running = await findRunningChallenge(executor, context.user.id)

      if (!running) {
        throw new ORPCError('NOT_FOUND', {
          message: 'Es läuft keine Challenge.'
        })
      }

      await closeChallenge(executor, running)

      const challenge = await findLatestChallenge(executor, context.user.id)

      return getChallengeState(executor, challenge!)
    })
  )

export default end
