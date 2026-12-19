import { eq, isNull } from 'drizzle-orm'
import { entries } from '../../database/schema'
import type Executor from '../../types/Executor'
import storeInterval from './storeInterval'

// Stops the running timer, if any. Its time is rounded and split like any
// other entry; a timer that rounds to nothing is removed.
export default async function stopTimer(executor: Executor) {
  const [running] = await executor
    .select()
    .from(entries)
    .where(isNull(entries.endedAt))

  if (!running) {
    return null
  }

  const stored = await storeInterval(executor, {
    id: running.id,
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
