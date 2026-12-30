import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { asc, desc } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { challenges, user } from '../../../database/schema'
import getChallengeState from '../../../methods/pushups/getChallengeState'
import selectChallenges from '../../../methods/pushups/selectChallenges'
import challengeSchema from '../../../schemas/pushups/challengeSchema'

const list = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'List the push-up challenges of everyone',
      description:
        'The latest challenge of every person who started one, sorted by name. Everyone sees everyone.'
    })
  )
  .output(z.array(challengeSchema))
  .handler(async () => {
    const rows = await selectChallenges(database).orderBy(
      asc(user.name),
      asc(challenges.userId),
      desc(challenges.createdAt)
    )
    const seen = new Set<string>()
    const latest = rows.filter((row) => {
      if (seen.has(row.userId)) {
        return false
      }

      seen.add(row.userId)

      return true
    })

    return Promise.all(
      latest.map((challenge) => getChallengeState(database, challenge))
    )
  })

export default list
