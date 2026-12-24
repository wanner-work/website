import { count } from 'drizzle-orm'
import { defineHandler } from 'nitro'
import database from '../../database/database'
import { user } from '../../database/schema'

// Whether the admin account still has to be created (first start).
export default defineHandler(async () => {
  const [row] = await database.select({ users: count() }).from(user)

  return { needsSetup: (row?.users ?? 0) === 0 }
})
