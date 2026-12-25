import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { count, eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { entries, projects } from '../../../database/schema'

const remove = os
  .meta(
    openapi({
      method: 'DELETE',
      summary: 'Delete a project',
      description:
        'Permanently delete a project. Only possible while it has no time entries; archive it otherwise. Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => {
    const [usage] = await database
      .select({ entries: count() })
      .from(entries)
      .where(eq(entries.projectId, input.id))

    if (usage && usage.entries > 0) {
      throw new ORPCError('CONFLICT', {
        message: 'Auf dem Projekt ist Zeit erfasst. Archiviere es stattdessen.'
      })
    }

    const [row] = await database
      .delete(projects)
      .where(eq(projects.id, input.id))
      .returning({ id: projects.id })

    if (!row) {
      throw new ORPCError('NOT_FOUND', { message: 'Projekt nicht gefunden.' })
    }

    return row
  })

export default remove
