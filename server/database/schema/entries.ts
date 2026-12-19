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

// An entry without `endedAt` is the running timer. The partial unique index
// guarantees that there is never more than one.
const entries = pgTable(
  'entries',
  {
    id: uuid().primaryKey().defaultRandom(),
    projectId: uuid()
      .notNull()
      .references(() => projects.id, { onDelete: 'restrict' }),
    description: text().notNull().default(''),
    startedAt: timestamp({ withTimezone: true }).notNull(),
    endedAt: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    index().on(table.startedAt),
    index().on(table.projectId),
    uniqueIndex('entries_single_running')
      .on(sql`(${table.endedAt} is null)`)
      .where(sql`${table.endedAt} is null`)
  ]
)

export default entries
