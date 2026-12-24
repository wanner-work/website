import {
  and,
  desc,
  eq,
  gt,
  ilike,
  inArray,
  isNull,
  lt,
  notInArray,
  or,
  type SQL
} from 'drizzle-orm'
import { clients, entries, projects, user } from '../../database/schema'
import type Executor from '../../types/Executor'

interface Options {
  ids?: string[]
  excludeIds?: string[]
  from?: Date
  to?: Date
  clientIds?: string[]
  projectIds?: string[]
  userIds?: string[]
  search?: string
  running?: boolean
  limit?: number
}

// Loads entries with their project and client, newest first. `from` and `to`
// select every entry that overlaps the period.
export default async function findEntries(
  executor: Executor,
  options: Options = {}
) {
  const conditions: (SQL | undefined)[] = []

  if (options.ids) {
    if (options.ids.length === 0) {
      return []
    }

    conditions.push(inArray(entries.id, options.ids))
  }

  if (options.excludeIds?.length) {
    conditions.push(notInArray(entries.id, options.excludeIds))
  }

  if (options.from) {
    conditions.push(
      or(isNull(entries.endedAt), gt(entries.endedAt, options.from))
    )
  }

  if (options.to) {
    conditions.push(lt(entries.startedAt, options.to))
  }

  if (options.clientIds?.length) {
    conditions.push(inArray(clients.id, options.clientIds))
  }

  if (options.projectIds?.length) {
    conditions.push(inArray(projects.id, options.projectIds))
  }

  if (options.userIds?.length) {
    conditions.push(inArray(entries.userId, options.userIds))
  }

  if (options.search?.trim()) {
    const pattern = `%${options.search.trim()}%`

    conditions.push(
      or(
        ilike(entries.description, pattern),
        ilike(projects.name, pattern),
        ilike(clients.name, pattern)
      )
    )
  }

  if (options.running) {
    conditions.push(isNull(entries.endedAt))
  }

  const query = executor
    .select({
      id: entries.id,
      description: entries.description,
      startedAt: entries.startedAt,
      endedAt: entries.endedAt,
      projectId: projects.id,
      projectName: projects.name,
      projectColor: projects.color,
      clientId: clients.id,
      clientName: clients.name,
      userId: user.id,
      userName: user.name
    })
    .from(entries)
    .innerJoin(projects, eq(entries.projectId, projects.id))
    .innerJoin(clients, eq(projects.clientId, clients.id))
    .leftJoin(user, eq(entries.userId, user.id))
    .where(and(...conditions))
    .orderBy(desc(entries.startedAt))
    .$dynamic()

  const rows = await (options.limit ? query.limit(options.limit) : query)
  const now = Date.now()

  return rows.map((row) => ({
    id: row.id,
    description: row.description,
    startedAt: row.startedAt,
    endedAt: row.endedAt,
    seconds: Math.max(
      0,
      Math.floor(
        ((row.endedAt?.getTime() ?? now) - row.startedAt.getTime()) / 1000
      )
    ),
    project: {
      id: row.projectId,
      name: row.projectName,
      color: row.projectColor
    },
    client: { id: row.clientId, name: row.clientName },
    user: row.userId ? { id: row.userId, name: row.userName ?? '' } : null
  }))
}
