import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { clients } from '../../database/schema'
import requireClient from '../../methods/clients/requireClient'
import addressSchema from '../../schemas/clients/addressSchema'
import clientSchema from '../../schemas/clients/clientSchema'

const update = os
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update a client',
      description:
        'Change name, address or archive state of a client. Issued invoices keep the address they were issued with.'
    })
  )
  .input(
    addressSchema.partial().extend({
      id: z.uuid(),
      archived: z
        .boolean()
        .optional()
        .describe(
          'Archive (true) or restore (false). Archived clients and their projects are hidden from pickers but stay in reports and invoices.'
        )
    })
  )
  .output(clientSchema)
  .handler(async ({ input }) => {
    const { id, archived, ...values } = input

    await requireClient(database, id)

    const patch = {
      ...values,
      ...(archived === undefined
        ? {}
        : { archivedAt: archived ? new Date() : null })
    }

    if (Object.values(patch).some((value) => value !== undefined)) {
      await database.update(clients).set(patch).where(eq(clients.id, id))
    }

    return requireClient(database, id)
  })

export default update
