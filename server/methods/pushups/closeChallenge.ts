import { eq } from 'drizzle-orm'
import getDayKey from '@/methods/pushups/days/getDayKey'
import { challenges } from '../../database/schema'
import type ChallengeRow from '../../interfaces/pushups/ChallengeRow'
import type Executor from '../../types/Executor'
import getChallengeState from './getChallengeState'

// Stores the end of a running challenge: on its missed day when one was
// missed, otherwise today, ended by hand.
export default async function closeChallenge(
  executor: Executor,
  challenge: ChallengeRow
) {
  const now = new Date()
  const state = await getChallengeState(executor, challenge, now)
  const missed = state.status === 'missed'

  await executor
    .update(challenges)
    .set({
      endedAt: now,
      endedOn: missed ? state.endedOn : getDayKey(now),
      endReason: missed ? 'missed' : 'ended'
    })
    .where(eq(challenges.id, challenge.id))
}
