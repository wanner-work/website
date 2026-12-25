import { ORPCError } from '@orpc/server'
import { eq } from 'drizzle-orm'
import { user } from '../../database/schema'
import type Executor from '../../types/Executor'

// Loads a user of the admin or fails with NOT_FOUND.
export default async function requireUser(executor: Executor, id: string) {
  const [row] = await executor
    .select({ id: user.id })
    .from(user)
    .where(eq(user.id, id))

  if (!row) {
    throw new ORPCError('NOT_FOUND', { message: 'Person nicht gefunden.' })
  }

  return row
}
