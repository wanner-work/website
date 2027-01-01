import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import type Context from '../../interfaces/Context'
import getAccess from '../../methods/users/getAccess'

const access = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'GET',
      summary: 'Get own access',
      description: 'Get your current role and permitted apps.'
    })
  )
  .output(
    z.object({ role: z.enum(['admin', 'normal']), apps: z.array(z.string()) })
  )
  .handler(({ context }) => getAccess(context.user.id))

export default access
