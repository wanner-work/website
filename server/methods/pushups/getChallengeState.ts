import { and, asc, eq, inArray, sum } from 'drizzle-orm'
import daysBetween from '@/methods/pushups/days/daysBetween'
import getDayKey from '@/methods/pushups/days/getDayKey'
import shiftDay from '@/methods/pushups/days/shiftDay'
import type ChallengeStatus from '@/types/pushups/ChallengeStatus'
import { sets } from '../../database/schema'
import type ChallengeRow from '../../interfaces/pushups/ChallengeRow'
import type Executor from '../../types/Executor'

// The state of a challenge on its days. A running challenge is over
// (`missed`) as soon as a day is still short once the day after it has
// ended: yesterday stays open until midnight, so forgotten sets can be added.
export default async function getChallengeState(
  executor: Executor,
  challenge: ChallengeRow,
  now = new Date()
) {
  const today = getDayKey(now)
  const rows = await executor
    .select({ day: sets.day, done: sum(sets.count).mapWith(Number) })
    .from(sets)
    .where(eq(sets.challengeId, challenge.id))
    .groupBy(sets.day)
  const doneBy = new Map(rows.map((row) => [row.day, row.done]))
  const last = challenge.endedOn ?? today
  const days = []
  let status: ChallengeStatus = challenge.endReason ?? 'running'

  for (let index = 0; ; index += 1) {
    const day = shiftDay(challenge.startedOn, index)

    if (day > last) {
      break
    }

    const target = challenge.startCount + index
    const done = doneBy.get(day) ?? 0
    const complete = done >= target

    days.push({ day, number: index + 1, target, done, complete })

    if (status === 'running' && !complete && daysBetween(day, today) >= 2) {
      status = 'missed'
      break
    }
  }

  const open =
    status === 'running'
      ? days
          .filter((item) => daysBetween(item.day, today) <= 1)
          .map((item) => item.day)
      : []
  const openSets =
    open.length > 0
      ? await executor
          .select({
            id: sets.id,
            day: sets.day,
            count: sets.count,
            createdAt: sets.createdAt
          })
          .from(sets)
          .where(
            and(eq(sets.challengeId, challenge.id), inArray(sets.day, open))
          )
          .orderBy(asc(sets.createdAt))
      : []

  return {
    id: challenge.id,
    user: { id: challenge.userId, name: challenge.userName },
    startCount: challenge.startCount,
    startedOn: challenge.startedOn,
    status,
    endedOn:
      status === 'missed'
        ? (days.at(-1)?.day ?? null)
        : (challenge.endedOn ?? null),
    total: rows.reduce((total, row) => total + row.done, 0),
    daysDone: days.filter((item) => item.complete).length,
    days,
    open,
    sets: openSets
  }
}
