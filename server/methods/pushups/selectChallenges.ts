import { eq } from 'drizzle-orm'
import { challenges, user } from '../../database/schema'
import type Executor from '../../types/Executor'

// The columns of a challenge with the name of its person (ChallengeRow).
export default function selectChallenges(executor: Executor) {
  return executor
    .select({
      id: challenges.id,
      userId: challenges.userId,
      userName: user.name,
      startCount: challenges.startCount,
      startedOn: challenges.startedOn,
      endedOn: challenges.endedOn,
      endReason: challenges.endReason
    })
    .from(challenges)
    .innerJoin(user, eq(user.id, challenges.userId))
}
