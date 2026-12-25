import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { count, eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { clients, projects } from '../../../database/schema'

const remove = os
  .meta(
    openapi({
      method: 'DELETE',
      summary: 'Delete a client',
      description:
        'Permanently delete a client. Only possible while it has no projects; archive it otherwise. Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => {
    const [usage] = await database
      .select({ projects: count() })
      .from(projects)
      .where(eq(projects.clientId, input.id))

    if (usage && usage.projects > 0) {
      throw new ORPCError('CONFLICT', {
        message: 'Der Kunde hat noch Projekte. Archiviere ihn stattdessen.'
      })
    }

    const [row] = await database
      .delete(clients)
      .where(eq(clients.id, input.id))
      .returning({ id: clients.id })

    if (!row) {
      throw new ORPCError('NOT_FOUND', { message: 'Kunde nicht gefunden.' })
    }

    return row
  })

export default remove
