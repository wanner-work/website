import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import database from '../../database/database'
import { clients } from '../../database/schema'
import requireClient from '../../methods/clients/requireClient'
import addressSchema from '../../schemas/clients/addressSchema'
import clientSchema from '../../schemas/clients/clientSchema'

const create = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Create a client',
      description:
        'Add a client for time tracking and invoices. Check clients_list first. The address is only needed for invoices and PDF reports.'
    })
  )
  .input(addressSchema.partial().required({ name: true }))
  .output(clientSchema)
  .handler(async ({ input }) => {
    const [row] = await database
      .insert(clients)
      .values(input)
      .returning({ id: clients.id })

    return requireClient(database, row!.id)
  })

export default create
