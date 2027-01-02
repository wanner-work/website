import { and, asc, eq, inArray, isNull, notExists, type SQL } from 'drizzle-orm'
import { bills, clients, projects } from '../../database/schema'
import type Executor from '../../types/Executor'

interface Options {
  ids?: string[]
  includeArchived?: boolean
}

// Clients by name. A client can be removed while no project and no invoice
// refers to it.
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

  const rows = await executor
    .select()
    .from(clients)
    .where(and(...conditions))
    .orderBy(asc(clients.name))
  const unused = await executor
    .select({ id: clients.id })
    .from(clients)
    .where(
      and(
        ...conditions,
        notExists(
          executor
            .select({ id: projects.id })
            .from(projects)
            .where(eq(projects.clientId, clients.id))
        ),
        notExists(
          executor
            .select({ id: bills.id })
            .from(bills)
            .where(eq(bills.clientId, clients.id))
        )
      )
    )
  const removable = new Set(unused.map((client) => client.id))

  return rows.map((client) => ({
    ...client,
    removable: removable.has(client.id)
  }))
}
