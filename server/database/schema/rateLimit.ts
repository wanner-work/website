import { bigint, integer, pgTable, text } from 'drizzle-orm/pg-core'

// Rate limit counters of Better Auth (`rateLimit.storage: 'database'`), so
// every function instance on Vercel counts the same requests. `key` is the
// client and path, `lastRequest` milliseconds since the epoch.
const rateLimit = pgTable('rate_limit', {
  id: text().primaryKey(),
  key: text().notNull().unique(),
  count: integer().notNull(),
  lastRequest: bigint({ mode: 'number' }).notNull()
})

export default rateLimit
