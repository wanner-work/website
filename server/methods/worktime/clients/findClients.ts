import { and, asc, count, eq, inArray, isNull, type SQL } from 'drizzle-orm'
import { clients, projects } from '../../../database/schema'
import type Executor from '../../../types/Executor'

interface Options {
  ids?: string[]
  includeArchived?: boolean
}

export default async function findClients(
  executor: Executor,
  options: Options = {}
) {
  const conditions: SQL[] = []

  if (options.ids) {
    conditions.push(inArray(clients.id, options.ids))
  }

  if (!options.includeArchived) {
    conditions.push(isNull(clients.archivedAt))
  }

  return executor
    .select({
      id: clients.id,
      name: clients.name,
      address: clients.address,
      archivedAt: clients.archivedAt,
      createdAt: clients.createdAt,
      projectCount: count(projects.id)
    })
    .from(clients)
    .leftJoin(projects, eq(projects.clientId, clients.id))
    .where(and(...conditions))
    .groupBy(clients.id)
    .orderBy(asc(clients.name))
}
