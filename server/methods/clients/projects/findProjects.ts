import { and, asc, eq, inArray, isNull, notExists, type SQL } from 'drizzle-orm'
import { bills, clients, entries, projects } from '../../../database/schema'
import type Executor from '../../../types/Executor'

interface Options {
  ids?: string[]
  clientId?: string
  includeArchived?: boolean
}

// Projects with their client. Without `includeArchived`, projects of an
// archived client are hidden as well. A project can be removed while no time
// entry and no invoice refers to it.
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
      project: projects,
      client: { id: clients.id, name: clients.name }
    })
    .from(projects)
    .innerJoin(clients, eq(projects.clientId, clients.id))
    .where(and(...conditions))
    .orderBy(asc(clients.name), asc(projects.name))
  const unused = await executor
    .select({ id: projects.id })
    .from(projects)
    .innerJoin(clients, eq(projects.clientId, clients.id))
    .where(
      and(
        ...conditions,
        notExists(
          executor
            .select({ id: entries.id })
            .from(entries)
            .where(eq(entries.projectId, projects.id))
        ),
        notExists(
          executor
            .select({ id: bills.id })
            .from(bills)
            .where(eq(bills.projectId, projects.id))
        )
      )
    )
  const removable = new Set(unused.map((project) => project.id))

  return rows.map(({ project, client }) => ({
    id: project.id,
    name: project.name,
    color: project.color,
    archivedAt: project.archivedAt,
    createdAt: project.createdAt,
    client,
    removable: removable.has(project.id)
  }))
}
