import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { and, eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { appAccess, user } from '../../database/schema'
import type Context from '../../interfaces/Context'
import lockAdmins from '../../methods/users/lockAdmins'
import accessSchema from '../../schemas/users/accessSchema'

// Change one grant without replacing the person's other grants or details.
const grant = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Change app access',
      description: 'Give or remove access to one app for a normal account.'
    })
  )
  .input(
    z.object({
      userId: z.string(),
      appId: accessSchema.shape.apps.in.element,
      allowed: z.boolean()
    })
  )
  .output(z.object({ success: z.boolean() }))
  .handler(({ input, context }) =>
    database.transaction(async (executor) => {
      await lockAdmins(executor, context.user.id)
      const [person] = await executor
        .select({ role: user.role })
        .from(user)
        .where(eq(user.id, input.userId))
        .for('update')

      if (!person) {
        throw new ORPCError('NOT_FOUND', { message: 'User not found.' })
      }

      if (person.role === 'admin') {
        throw new ORPCError('BAD_REQUEST', {
          message: 'Admins always have access to every app.'
        })
      }

      if (input.allowed) {
        await executor
          .insert(appAccess)
          .values({ userId: input.userId, appId: input.appId })
          .onConflictDoNothing()
      } else {
        await executor
          .delete(appAccess)
          .where(
            and(
              eq(appAccess.userId, input.userId),
              eq(appAccess.appId, input.appId)
            )
          )
      }

      return { success: true }
    })
  )

export default grant
