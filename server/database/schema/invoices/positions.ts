import {
  index,
  integer,
  numeric,
  text,
  timestamp,
  uuid
} from 'drizzle-orm/pg-core'
import bills from './bills'
import invoices from './invoices'

// The lines of an invoice, in the order of `rank`. Prices are centimes.
const positions = invoices.table(
  'positions',
  {
    id: uuid().primaryKey().defaultRandom(),
    billId: uuid()
      .notNull()
      .references(() => bills.id, { onDelete: 'cascade' }),
    rank: integer().notNull(),
    period: text().notNull().default(''),
    description: text().notNull(),
    quantity: numeric({ precision: 12, scale: 3, mode: 'number' }).notNull(),
    unit: text().notNull().default(''),
    unitPrice: integer().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [index().on(table.billId, table.rank)]
)

export default positions
