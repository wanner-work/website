import { desc, eq } from 'drizzle-orm'
import { challenges } from '../../database/schema'
import type Executor from '../../types/Executor'
import selectChallenges from './selectChallenges'

// The latest challenge of a person, running or over.
export default async function findLatestChallenge(
  executor: Executor,
  userId: string
) {
  const [row] = await selectChallenges(executor)
    .where(eq(challenges.userId, userId))
    .orderBy(desc(challenges.createdAt))
    .limit(1)

  return row
}
