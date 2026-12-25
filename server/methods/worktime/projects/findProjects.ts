import { and, asc, count, eq, inArray, isNull, type SQL } from 'drizzle-orm'
import { clients, entries, projects } from '../../../database/schema'
import type Executor from '../../../types/Executor'

interface Options {
  ids?: string[]
  clientId?: string
  includeArchived?: boolean
}

// Projects with their client. Without `includeArchived`, projects of an
// archived client are hidden as well.
export default async function findProjects(
  executor: Executor,
  options: Options = {}
) {
  const conditions: SQL[] = []

  if (options.ids) {
    conditions.push(inArray(projects.id, options.ids))
  }

  if (options.clientId) {
    conditions.push(eq(projects.clientId, options.clientId))
  }

  if (!options.includeArchived) {
    conditions.push(isNull(projects.archivedAt), isNull(clients.archivedAt))
  }

  const rows = await executor
    .select({
      id: projects.id,
      name: projects.name,
      color: projects.color,
      archivedAt: projects.archivedAt,
      createdAt: projects.createdAt,
      clientId: clients.id,
      clientName: clients.name,
      entryCount: count(entries.id)
    })
    .from(projects)
    .innerJoin(clients, eq(projects.clientId, clients.id))
    .leftJoin(entries, eq(entries.projectId, projects.id))
    .where(and(...conditions))
    .groupBy(projects.id, clients.id)
    .orderBy(asc(clients.name), asc(projects.name))

  return rows.map(({ clientId, clientName, ...project }) => ({
    ...project,
    client: { id: clientId, name: clientName }
  }))
}
