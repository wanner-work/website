import { ORPCError } from '@orpc/server'
import type Executor from '../../../types/Executor'
import findProjects from '../../clients/projects/findProjects'
import requireClient from '../../clients/requireClient'

// Checks who an invoice goes to: the client exists, and the project, if any,
// is one of theirs.
export default async function requireTarget(
  executor: Executor,
  clientId: string,
  projectId: string | null
) {
  await requireClient(executor, clientId)

  if (!projectId) {
    return
  }

  const [project] = await findProjects(executor, {
    ids: [projectId],
    clientId,
    includeArchived: true
  })

  if (!project) {
    throw new ORPCError('BAD_REQUEST', {
      message: 'Das Projekt gehört nicht zu diesem Kunden.'
    })
  }
}
