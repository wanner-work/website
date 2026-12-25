import { ORPCError } from '@orpc/server'
import { eq } from 'drizzle-orm'
import { clients, projects } from '../../../database/schema'
import type Executor from '../../../types/Executor'

interface Options {
  active?: boolean
}

// Loads a project or fails with NOT_FOUND. With `active`, archived projects
// (or projects of an archived client) fail as well.
export default async function requireProject(
  executor: Executor,
  id: string,
  options: Options = {}
) {
  const [project] = await executor
    .select({
      id: projects.id,
      archivedAt: projects.archivedAt,
      clientArchivedAt: clients.archivedAt
    })
    .from(projects)
    .innerJoin(clients, eq(projects.clientId, clients.id))
    .where(eq(projects.id, id))

  if (!project) {
    throw new ORPCError('NOT_FOUND', { message: 'Projekt nicht gefunden.' })
  }

  if (options.active && (project.archivedAt || project.clientArchivedAt)) {
    throw new ORPCError('BAD_REQUEST', {
      message: 'Das Projekt ist archiviert.'
    })
  }

  return project
}
