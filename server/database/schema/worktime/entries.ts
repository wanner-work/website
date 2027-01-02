import { sql } from 'drizzle-orm'
import { index, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import projects from '../clients/projects'
import user from '../user'
import worktime from './worktime'

// An entry without `endedAt` is a running timer. The partial unique index
// guarantees that every user has at most one. `userId` is who worked the time.
const entries = worktime.table(
  'entries',
  {
    id: uuid().primaryKey().defaultRandom(),
    projectId: uuid()
      .notNull()
      .references(() => projects.id, { onDelete: 'restrict' }),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'restrict' }),
    description: text().notNull().default(''),
    startedAt: timestamp({ withTimezone: true }).notNull(),
    endedAt: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    // Periods of everyone (reports, entries list) and of one user (overlap
    // checks, the person filter). The second also serves the foreign key.
    index().on(table.startedAt),
    index().on(table.userId, table.startedAt),
    index().on(table.projectId),
    uniqueIndex('entries_single_running')
      .on(table.userId)
      .where(sql`${table.endedAt} is null`)
  ]
)

export default entries
