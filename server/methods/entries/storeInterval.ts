import { eq } from 'drizzle-orm'
import { entries } from '../../database/schema'
import type Executor from '../../types/Executor'
import getSettings from '../settings/getSettings'
import roundEnd from '../time/roundEnd'
import splitAtMidnight from '../time/splitAtMidnight'
import findEntries from './findEntries'

interface Options {
  id?: string
  userId: string | null
  projectId: string
  description: string
  startedAt: Date
  endedAt: Date
}

// Stores a finished interval the way every write does: rounds its duration,
// splits it at midnight and reports the entries of the same user it overlaps. With `id` the
// first part replaces that entry. Returns null when nothing is left after
// rounding.
export default async function storeInterval(
  executor: Executor,
  options: Options
) {
  const settings = await getSettings(executor)
  const endedAt = roundEnd(options.startedAt, options.endedAt, {
    minutes: settings.roundingMinutes,
    mode: settings.roundingMode
  })

  if (endedAt <= options.startedAt) {
    return null
  }

  const parts = splitAtMidnight({ startedAt: options.startedAt, endedAt })
  const ids: string[] = []

  for (const [index, part] of parts.entries()) {
    const values = {
      userId: options.userId,
      projectId: options.projectId,
      description: options.description,
      ...part
    }

    if (index === 0 && options.id) {
      await executor
        .update(entries)
        .set(values)
        .where(eq(entries.id, options.id))
      ids.push(options.id)
    } else {
      const [row] = await executor
        .insert(entries)
        .values(values)
        .returning({ id: entries.id })

      ids.push(row!.id)
    }
  }

  return {
    entries: await findEntries(executor, { ids }),
    overlaps: await findEntries(executor, {
      from: options.startedAt,
      to: endedAt,
      excludeIds: ids,
      userIds: options.userId ? [options.userId] : undefined
    }),
    discarded: false
  }
}
