import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import type * as z from 'zod'
import database from '../../../database/database'
import getSettings from '../../../methods/worktime/settings/getSettings'
import settingsSchema from '../../../schemas/worktime/settingsSchema'

const get = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'Get settings',
      description: 'Rounding rule and the sender shown on PDF reports.'
    })
  )
  .output(settingsSchema)
  .handler(
    async () => (await getSettings(database)) as z.infer<typeof settingsSchema>
  )

export default get
