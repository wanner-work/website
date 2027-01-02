import { sql } from 'drizzle-orm'
import { check, integer, text } from 'drizzle-orm/pg-core'
import invoices from './invoices'

// A single row (id 1): who sends the invoices and where the money goes. The
// values are entered in the app, never in the code: the repository is public.
const invoiceSettings = invoices.table(
  'settings',
  {
    id: integer().primaryKey().default(1),
    name: text().notNull().default(''),
    street: text().notNull().default(''),
    houseNumber: text().notNull().default(''),
    postalCode: text().notNull().default(''),
    city: text().notNull().default(''),
    country: text().notNull().default('CH'),
    email: text().notNull().default(''),
    website: text().notNull().default(''),
    iban: text().notNull().default(''),
    dueDays: integer().notNull().default(30)
  },
  (table) => [check('settings_single_row', sql`${table.id} = 1`)]
)

export default invoiceSettings
