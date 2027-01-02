import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { projects } from '../../../database/schema'
import findProjects from '../../../methods/clients/projects/findProjects'

const remove = os
  .meta(
    openapi({
      method: 'DELETE',
      summary: 'Delete a project',
      description:
        'Permanently delete a project. Only possible without time entries and invoices; archive it otherwise. Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => {
    const [project] = await findProjects(database, {
      ids: [input.id],
      includeArchived: true
    })

    if (!project) {
      throw new ORPCError('NOT_FOUND', { message: 'Projekt nicht gefunden.' })
    }

    if (!project.removable) {
      throw new ORPCError('CONFLICT', {
        message:
          'Auf dem Projekt sind Zeit oder Rechnungen erfasst. Archiviere es stattdessen.'
      })
    }

    await database.delete(projects).where(eq(projects.id, input.id))

    return { id: input.id }
  })

export default remove
