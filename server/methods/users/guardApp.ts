import { ORPCError, os } from '@orpc/server'
import type Context from '../../interfaces/Context'
import getAccess from './getAccess'

export default function guardApp(appId: string) {
  return os.$context<Context>().use(async ({ context, next }) => {
    const access = await getAccess(context.user.id)

    if (!access.apps.includes(appId)) {
      throw new ORPCError('FORBIDDEN', {
        message: 'You do not have access to this app. Ask an admin.'
      })
    }

    return next()
  })
}
