import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { clients } from '../../database/schema'
import requireClient from '../../methods/clients/requireClient'

const remove = os
  .meta(
    openapi({
      method: 'DELETE',
      summary: 'Delete a client',
      description:
        'Permanently delete a client. Only possible without projects and invoices; archive it otherwise. Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => {
    const client = await requireClient(database, input.id)

    if (!client.removable) {
      throw new ORPCError('CONFLICT', {
        message:
          'Der Kunde hat noch Projekte oder Rechnungen. Archiviere ihn stattdessen.'
      })
    }

    await database.delete(clients).where(eq(clients.id, input.id))

    return { id: input.id }
  })

export default remove
