import {
  date,
  index,
  integer,
  jsonb,
  text,
  timestamp,
  uuid
} from 'drizzle-orm/pg-core'
import type Address from '@/interfaces/clients/Address'
import type Sender from '@/interfaces/invoices/Sender'
import type BillKind from '@/types/invoices/BillKind'
import type BillStatus from '@/types/invoices/BillStatus'
import clients from '../clients/clients'
import projects from '../clients/projects'
import invoices from './invoices'

// One invoice. It gets its number when it is issued for the first time and
// keeps it. Issuing also freezes the sender and the client as recipient, so the PDF
// stays the same when an address or the IBAN changes later.
const bills = invoices.table(
  'bills',
  {
    id: uuid().primaryKey().defaultRandom(),
    clientId: uuid()
      .notNull()
      .references(() => clients.id, { onDelete: 'restrict' }),
    // Only for our own overview, never printed.
    projectId: uuid().references(() => projects.id, { onDelete: 'restrict' }),
    kind: text().$type<BillKind>().notNull().default('invoice'),
    status: text().$type<BillStatus>().notNull().default('draft'),
    number: text().unique(),
    title: text().notNull(),
    text: text().notNull().default(''),
    note: text().notNull().default(''),
    issuedOn: date().notNull(),
    dueDays: integer().notNull(),
    paidOn: date(),
    sender: jsonb().$type<Sender>(),
    recipient: jsonb().$type<Address>(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    index().on(table.clientId),
    index().on(table.projectId),
    index().on(table.issuedOn, table.createdAt)
  ]
)

export default bills
