import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { APIError } from 'better-auth/api'
import * as z from 'zod'
import database from '../../database/database'
import auth from '../../handlers/auth'
import storeAccess from '../../methods/users/storeAccess'
import accessSchema from '../../schemas/users/accessSchema'
import userSchema from '../../schemas/userSchema'

// Better Auth creates the account and hashes its password without signing
// the new person in. The router requires admin permission before this call.
const create = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Create a user',
      description: 'Create another account with username and password.'
    })
  )
  .input(
    z
      .object({
        name: z.string().trim().min(1),
        username: z
          .string()
          .trim()
          .min(3)
          .max(30)
          .regex(/^[a-zA-Z0-9_.]+$/),
        email: z.email(),
        password: z.string().min(10)
      })
      .extend(accessSchema.shape)
  )
  .output(userSchema)
  .handler(async ({ input }) => {
    try {
      const { role, apps, username, ...details } = input
      const { user } = await auth.api.createUser({
        body: {
          ...details,
          role,
          data: { username: username.toLowerCase(), displayUsername: username }
        }
      })

      await database.transaction(async (executor) => {
        await storeAccess(executor, user.id, { role, apps })
      })

      return {
        id: user.id,
        name: user.name,
        username,
        email: user.email,
        createdAt: user.createdAt,
        role,
        apps
      }
    } catch (error) {
      if (error instanceof APIError) {
        throw new ORPCError('BAD_REQUEST', { message: error.message })
      }

      throw error
    }
  })

export default create
