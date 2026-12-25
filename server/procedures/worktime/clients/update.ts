import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { clients } from '../../../database/schema'
import findClients from '../../../methods/worktime/clients/findClients'
import clientSchema from '../../../schemas/worktime/clientSchema'

const update = os
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update a client',
      description: 'Change name, address or archive state of a client.'
    })
  )
  .input(
    z.object({
      id: z.uuid(),
      name: z.string().trim().min(1).optional(),
      address: z.string().optional(),
      archived: z
        .boolean()
        .optional()
        .describe(
          'Archive (true) or restore (false). Archived clients and their projects are hidden from pickers but stay in reports.'
        )
    })
  )
  .output(clientSchema)
  .handler(async ({ input }) => {
    const { id, archived, ...values } = input
    const [row] = await database
      .update(clients)
      .set({
        ...values,
        ...(archived === undefined
          ? {}
          : { archivedAt: archived ? new Date() : null })
      })
      .where(eq(clients.id, id))
      .returning({ id: clients.id })

    if (!row) {
      throw new ORPCError('NOT_FOUND', { message: 'Kunde nicht gefunden.' })
    }

    const [client] = await findClients(database, {
      ids: [id],
      includeArchived: true
    })

    return client!
  })

export default update
