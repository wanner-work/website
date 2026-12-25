import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import { clients } from '../../../database/schema'
import findClients from '../../../methods/worktime/clients/findClients'
import clientSchema from '../../../schemas/worktime/clientSchema'

const create = os
  .meta(openapi({ method: 'POST', summary: 'Create a client' }))
  .input(
    z.object({
      name: z.string().trim().min(1).describe('Name of the client.'),
      address: z
        .string()
        .optional()
        .describe('Postal address for PDF reports, one line per row.')
    })
  )
  .output(clientSchema)
  .handler(async ({ input }) => {
    const [row] = await database
      .insert(clients)
      .values({ name: input.name, address: input.address ?? '' })
      .returning({ id: clients.id })
    const [client] = await findClients(database, {
      ids: [row!.id],
      includeArchived: true
    })

    return client!
  })

export default create
