import { sql } from 'drizzle-orm'
import {
  index,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core'
import projects from './projects'
import user from './user'

// An entry without `endedAt` is a running timer. The partial unique index
// guarantees that every user has at most one. `userId` is who worked the time;
// it is null only for entries from before the first account, which the first
// account takes over (server/handlers/auth.ts).
const entries = pgTable(
  'entries',
  {
    id: uuid().primaryKey().defaultRandom(),
    projectId: uuid()
      .notNull()
      .references(() => projects.id, { onDelete: 'restrict' }),
    userId: text().references(() => user.id, { onDelete: 'restrict' }),
    description: text().notNull().default(''),
    startedAt: timestamp({ withTimezone: true }).notNull(),
    endedAt: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    index().on(table.startedAt),
    index().on(table.projectId),
    index().on(table.userId),
    uniqueIndex('entries_single_running')
      .on(table.userId)
      .where(sql`${table.endedAt} is null`)
  ]
)

export default entries
