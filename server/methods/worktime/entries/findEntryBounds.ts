import { and, eq, inArray, max, min, type SQL } from 'drizzle-orm'
import { clients, entries, projects } from '../../../database/schema'
import type Executor from '../../../types/Executor'

interface Options {
  clientIds?: string[]
  projectIds?: string[]
  userIds?: string[]
}

// The start of the earliest and the latest matching entry, ignoring any
// period, or null when nothing matches. Respects client, project and user
// filters; an empty filter list matches nothing.
export default async function findEntryBounds(
  executor: Executor,
  options: Options = {}
) {
  const conditions: (SQL | undefined)[] = []

  if (options.clientIds) {
    if (options.clientIds.length === 0) {
      return null
    }

    conditions.push(inArray(clients.id, options.clientIds))
  }

  if (options.projectIds) {
    if (options.projectIds.length === 0) {
      return null
    }

    conditions.push(inArray(projects.id, options.projectIds))
  }

  if (options.userIds) {
    if (options.userIds.length === 0) {
      return null
    }

    conditions.push(inArray(entries.userId, options.userIds))
  }

  const [row] = await executor
    .select({
      first: min(entries.startedAt),
      last: max(entries.startedAt)
    })
    .from(entries)
    .innerJoin(projects, eq(entries.projectId, projects.id))
    .innerJoin(clients, eq(projects.clientId, clients.id))
    .where(and(...conditions))

  if (!row?.first || !row.last) {
    return null
  }

  return { first: row.first, last: row.last }
}
