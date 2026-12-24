import { asc, isNull } from 'drizzle-orm'
import database from '../../database/database'
import { entries, user } from '../../database/schema'

// Entries from before the first account have no user: they belong to the
// first account. Runs on server start and after every new account.
export default async function adoptEntries() {
  const [first] = await database
    .select({ id: user.id })
    .from(user)
    .orderBy(asc(user.createdAt))
    .limit(1)

  if (first) {
    await database
      .update(entries)
      .set({ userId: first.id })
      .where(isNull(entries.userId))
  }
}
