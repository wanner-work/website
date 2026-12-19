import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import database from '../../database/database'
import stopTimer from '../../methods/entries/stopTimer'
import savedSchema from '../../schemas/savedSchema'

const stop = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Stop the timer',
      description:
        'Stop the running timer. Its duration is rounded and split at midnight. `discarded` is true when the rounded duration was zero and the entry was dropped. Returns null when no timer runs.'
    })
  )
  .output(savedSchema.nullable())
  .handler(() => database.transaction((executor) => stopTimer(executor)))

export default stop
