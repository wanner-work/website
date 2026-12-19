import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import database from '../../database/database'
import findEntries from '../../methods/entries/findEntries'
import entrySchema from '../../schemas/entrySchema'

const current = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'Get the running timer',
      description:
        'Return the running timer with its elapsed seconds, or null when no timer runs.'
    })
  )
  .output(entrySchema.nullable())
  .handler(async () => {
    const [running] = await findEntries(database, { running: true })

    return running ?? null
  })

export default current
