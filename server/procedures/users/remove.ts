import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { count, eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import {
  apikey,
  challenges,
  entries,
  reactions,
  user
} from '../../database/schema'
import type Context from '../../interfaces/Context'
import lockAdmins from '../../methods/users/lockAdmins'

const remove = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'DELETE',
      summary: 'Delete a user',
      description:
        'Delete another account with its sessions, passkeys and API keys. Not possible while time entries, push-up challenges or reactions belong to it.'
    })
  )
  .input(z.object({ id: z.string() }))
  .output(z.object({ id: z.string() }))
  .handler(({ input, context }) =>
    database.transaction(async (executor) => {
      await lockAdmins(executor, context.user.id)
      if (input.id === context.user.id) {
        throw new ORPCError('BAD_REQUEST', {
          message: 'You cannot delete your own account.'
        })
      }

      const [row] = await executor
        .select({ entries: count() })
        .from(entries)
        .where(eq(entries.userId, input.id))

      if ((row?.entries ?? 0) > 0) {
        throw new ORPCError('CONFLICT', {
          message: 'Time entries still belong to this user.'
        })
      }

      const [challenge] = await executor
        .select({ challenges: count() })
        .from(challenges)
        .where(eq(challenges.userId, input.id))

      if ((challenge?.challenges ?? 0) > 0) {
        throw new ORPCError('CONFLICT', {
          message: 'Push-up challenges still belong to this user.'
        })
      }

      const [reaction] = await executor
        .select({ reactions: count() })
        .from(reactions)
        .where(eq(reactions.userId, input.id))

      if ((reaction?.reactions ?? 0) > 0) {
        throw new ORPCError('CONFLICT', {
          message: 'Push-up reactions still belong to this user.'
        })
      }

      // API keys refer to their owner without a foreign key.
      await executor.delete(apikey).where(eq(apikey.referenceId, input.id))

      const [removed] = await executor
        .delete(user)
        .where(eq(user.id, input.id))
        .returning({ id: user.id })

      if (!removed) {
        throw new ORPCError('NOT_FOUND', { message: 'User not found.' })
      }

      return removed
    })
  )

export default remove
