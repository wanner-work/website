import { and, eq, isNull } from 'drizzle-orm'
import { challenges } from '../../database/schema'
import type Executor from '../../types/Executor'
import selectChallenges from './selectChallenges'

// The challenge of a person that has not been closed yet. It may still be
// over by a missed day (see getChallengeState).
export default async function findRunningChallenge(
  executor: Executor,
  userId: string
) {
  const [row] = await selectChallenges(executor).where(
    and(eq(challenges.userId, userId), isNull(challenges.endedAt))
  )

  return row
}
