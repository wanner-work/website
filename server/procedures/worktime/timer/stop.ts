import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import database from '../../../database/database'
import type Context from '../../../interfaces/Context'
import stopTimer from '../../../methods/worktime/entries/stopTimer'
import savedSchema from '../../../schemas/worktime/savedSchema'

const stop = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'POST',
      summary: 'Stop the timer',
      description:
        'Stop the running timer of the current user. Its duration is rounded and split at midnight. `discarded` is true when the rounded duration was zero and the entry was dropped. Returns null when no timer runs.'
    })
  )
  .output(savedSchema.nullable())
  .handler(({ context }) =>
    database.transaction((executor) => stopTimer(executor, context.user.id))
  )

export default stop
