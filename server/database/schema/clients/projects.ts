import { index, text, timestamp, uuid } from 'drizzle-orm/pg-core'
import type ProjectColor from '@/types/clients/ProjectColor'
import clients from './clients'
import clientsSchema from './clientsSchema'

const projects = clientsSchema.table(
  'projects',
  {
    id: uuid().primaryKey().defaultRandom(),
    clientId: uuid()
      .notNull()
      .references(() => clients.id, { onDelete: 'restrict' }),
    name: text().notNull(),
    color: text().$type<ProjectColor>().notNull().default('mint'),
    archivedAt: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [index().on(table.clientId)]
)

export default projects
