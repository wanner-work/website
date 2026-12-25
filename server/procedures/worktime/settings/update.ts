import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import type * as z from 'zod'
import database from '../../../database/database'
import { settings } from '../../../database/schema'
import getSettings from '../../../methods/worktime/settings/getSettings'
import settingsSchema from '../../../schemas/worktime/settingsSchema'

const update = os
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update settings',
      description:
        'Change the rounding rule or the sender on PDF reports. Rounding applies to time saved afterwards.'
    })
  )
  .input(settingsSchema.partial())
  .output(settingsSchema)
  .handler(async ({ input }) => {
    await getSettings(database)
    await database.update(settings).set(input).where(eq(settings.id, 1))

    return (await getSettings(database)) as z.infer<typeof settingsSchema>
  })

export default update
