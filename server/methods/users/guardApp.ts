import { ORPCError, os } from '@orpc/server'
import type Context from '../../interfaces/Context'
import getAccess from './getAccess'

// Lets a request through when the caller may open at least one of the apps.
export default function guardApp(...appIds: string[]) {
  return os.$context<Context>().use(async ({ context, next }) => {
    const access = await getAccess(context.user.id)

    if (!appIds.some((id) => access.apps.includes(id))) {
      throw new ORPCError('FORBIDDEN', {
        message: 'You do not have access to this app. Ask an admin.'
      })
    }

    return next()
  })
}
