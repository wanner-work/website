import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { APIError } from 'better-auth/api'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { session } from '../../database/schema'
import auth from '../../handlers/auth'
import userSchema from '../../schemas/userSchema'

// Called on the server without a request, so the sign-up hook lets it pass
// (server/handlers/auth.ts) and the browser keeps its own session. Sign-up
// also signs the new user in; that session is of no use here.
const create = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Create a user',
      description: 'Create another account with username and password.'
    })
  )
  .input(
    z.object({
      name: z.string().trim().min(1),
      username: z.string().trim().min(3),
      email: z.email(),
      password: z.string().min(10)
    })
  )
  .output(userSchema)
  .handler(async ({ input }) => {
    try {
      const { user } = await auth.api.signUpEmail({ body: input })

      await database.delete(session).where(eq(session.userId, user.id))

      return {
        id: user.id,
        name: user.name,
        username: user.displayUsername ?? user.username ?? null,
        email: user.email,
        createdAt: user.createdAt
      }
    } catch (error) {
      if (error instanceof APIError) {
        throw new ORPCError('BAD_REQUEST', { message: error.message })
      }

      throw error
    }
  })

export default create
