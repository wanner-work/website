import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../database/database'
import findClients from '../../methods/clients/findClients'
import clientSchema from '../../schemas/clients/clientSchema'

const list = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'List clients',
      description:
        'List the clients (customers) of Worktime and Invoices alphabetically, with their address. Every project belongs to exactly one client.'
    })
  )
  .input(
    z.object({
      includeArchived: z
        .boolean()
        .optional()
        .describe('Also return archived clients.')
    })
  )
  .output(z.array(clientSchema))
  .handler(({ input }) => findClients(database, input))

export default list
