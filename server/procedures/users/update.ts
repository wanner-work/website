import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { and, eq, ne, or } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { user } from '../../database/schema'
import userSchema from '../../schemas/userSchema'

// Name, username and e-mail of any account. The username follows the rules
// of the Better Auth username plugin: stored lowercase, shown as entered.
const update = os
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update a user',
      description: 'Change name, username and e-mail of an account.'
    })
  )
  .input(
    z.object({
      id: z.string(),
      name: z.string().trim().min(1),
      username: z
        .string()
        .trim()
        .min(3)
        .max(30)
        .regex(/^[a-zA-Z0-9_.]+$/, 'Letters, digits, "_" and "." only.'),
      email: z.email().trim().toLowerCase()
    })
  )
  .output(userSchema)
  .handler(async ({ input }) => {
    const username = input.username.toLowerCase()
    const [taken] = await database
      .select({ username: user.username, email: user.email })
      .from(user)
      .where(
        and(
          ne(user.id, input.id),
          or(eq(user.username, username), eq(user.email, input.email))
        )
      )
      .limit(1)

    if (taken) {
      throw new ORPCError('CONFLICT', {
        message:
          taken.email === input.email
            ? 'This e-mail is already used by another account.'
            : 'This username is already taken.'
      })
    }

    const [updated] = await database
      .update(user)
      .set({
        name: input.name,
        username,
        displayUsername: input.username,
        email: input.email
      })
      .where(eq(user.id, input.id))
      .returning({
        id: user.id,
        name: user.name,
        username: user.displayUsername,
        email: user.email,
        createdAt: user.createdAt
      })

    if (!updated) {
      throw new ORPCError('NOT_FOUND', { message: 'User not found.' })
    }

    return updated
  })

export default update
