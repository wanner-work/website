import { ORPCError } from '@orpc/server'
import getDayKey from '@/methods/pushups/days/getDayKey'
import type Executor from '../../types/Executor'
import findRunningChallenge from './findRunningChallenge'
import getChallengeState from './getChallengeState'

// The running challenge of a person and the day a write is for (today when
// none is given). Refused without a running challenge or when the day is no
// longer open.
export default async function requireOpenDay(
  executor: Executor,
  userId: string,
  day?: string
) {
  const challenge = await findRunningChallenge(executor, userId)

  if (!challenge) {
    throw new ORPCError('BAD_REQUEST', {
      message: 'Es läuft keine Challenge.'
    })
  }

  const state = await getChallengeState(executor, challenge)

  if (state.status !== 'running') {
    throw new ORPCError('BAD_REQUEST', {
      message: 'Die Challenge ist vorbei: ein Tag wurde verpasst.'
    })
  }

  const key = day ?? getDayKey(new Date())
  const found = state.days.find((item) => item.day === key)

  if (!found || !state.open.includes(key)) {
    throw new ORPCError('BAD_REQUEST', {
      message: 'Eintragen geht nur für heute und gestern.'
    })
  }

  return { challenge, state, day: found }
}
