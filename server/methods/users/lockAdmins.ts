import { ORPCError } from '@orpc/server'
import { asc, eq } from 'drizzle-orm'
import { user } from '../../database/schema'
import type Executor from '../../types/Executor'

// Serialize account changes and recheck the actor after taking the locks.
// Two admins must not be able to demote or remove each other concurrently.
export default async function lockAdmins(executor: Executor, actorId: string) {
  const admins = await executor
    .select({ id: user.id })
    .from(user)
    .where(eq(user.role, 'admin'))
    .orderBy(asc(user.id))
    .for('update')

  if (!admins.some((admin) => admin.id === actorId)) {
    throw new ORPCError('FORBIDDEN', {
      message: 'Only admins can manage users.'
    })
  }
}
