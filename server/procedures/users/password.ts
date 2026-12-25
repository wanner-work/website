import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { session, user } from '../../database/schema'
import auth from '../../handlers/auth'
import type Context from '../../interfaces/Context'

// Sets a new password for another account, the way the admin plugin of
// Better Auth does, and signs it out everywhere. Your own password is changed
// with the current one under Account.
const password = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'PUT',
      summary: 'Set the password of a user',
      description:
        'Set a new password for another account and end its sessions.'
    })
  )
  .input(z.object({ id: z.string(), password: z.string().min(10).max(128) }))
  .output(z.object({ id: z.string() }))
  .handler(async ({ input, context }) => {
    if (input.id === context.user.id) {
      throw new ORPCError('BAD_REQUEST', {
        message: 'Change your own password under Account.'
      })
    }

    const [found] = await database
      .select({ id: user.id })
      .from(user)
      .where(eq(user.id, input.id))

    if (!found) {
      throw new ORPCError('NOT_FOUND', { message: 'User not found.' })
    }

    const authContext = await auth.$context
    const hash = await authContext.password.hash(input.password)

    if (await authContext.internalAdapter.findCredentialAccount(found.id)) {
      await authContext.internalAdapter.updatePassword(found.id, hash)
    } else {
      await authContext.internalAdapter.createAccount({
        userId: found.id,
        providerId: 'credential',
        accountId: found.id,
        password: hash
      })
    }

    await database.delete(session).where(eq(session.userId, found.id))

    return found
  })

export default password
