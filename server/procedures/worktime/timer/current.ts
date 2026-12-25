import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import database from '../../../database/database'
import type Context from '../../../interfaces/Context'
import findEntries from '../../../methods/worktime/entries/findEntries'
import entrySchema from '../../../schemas/worktime/entrySchema'

const current = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'GET',
      summary: 'Get the running timer',
      description:
        'Return the running timer of the current user with its elapsed seconds, or null when none runs.'
    })
  )
  .output(entrySchema.nullable())
  .handler(async ({ context }) => {
    const [running] = await findEntries(database, {
      running: true,
      userIds: [context.user.id]
    })

    return running ?? null
  })

export default current
