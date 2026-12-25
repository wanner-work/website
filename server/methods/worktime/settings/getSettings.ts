import { eq } from 'drizzle-orm'
import { settings } from '../../../database/schema'
import type Executor from '../../../types/Executor'

// Reads the single settings row, created with defaults on first use.
export default async function getSettings(executor: Executor) {
  await executor.insert(settings).values({ id: 1 }).onConflictDoNothing()

  const [row] = await executor.select().from(settings).where(eq(settings.id, 1))

  return row!
}
