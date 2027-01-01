import { eq } from 'drizzle-orm'
import * as z from 'zod'
import { appAccess, user } from '../../database/schema'
import accessSchema from '../../schemas/users/accessSchema'
import type Executor from '../../types/Executor'

export default async function storeAccess(
  executor: Executor,
  userId: string,
  access: z.infer<typeof accessSchema>
) {
  await executor
    .update(user)
    .set({ role: access.role })
    .where(eq(user.id, userId))
  await executor.delete(appAccess).where(eq(appAccess.userId, userId))

  if (access.apps.length) {
    await executor
      .insert(appAccess)
      .values(access.apps.map((appId) => ({ userId, appId })))
  }
}
