import { and, eq, isNull } from 'drizzle-orm'
import { entries } from '../../../database/schema'
import type Executor from '../../../types/Executor'
import storeInterval from './storeInterval'

// Stops the running timer of a user, if any. Its time is rounded and split
// like any other entry; a timer that rounds to nothing is removed.
export default async function stopTimer(executor: Executor, userId: string) {
  const [running] = await executor
    .select()
    .from(entries)
    .where(and(eq(entries.userId, userId), isNull(entries.endedAt)))

  if (!running) {
    return null
  }

  const stored = await storeInterval(executor, {
    id: running.id,
    userId,
    projectId: running.projectId,
    description: running.description,
    startedAt: running.startedAt,
    endedAt: new Date()
  })

  if (stored) {
    return stored
  }

  await executor.delete(entries).where(eq(entries.id, running.id))

  return { entries: [], overlaps: [], discarded: true }
}
