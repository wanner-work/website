import { sql } from 'drizzle-orm'
import { check, integer, text } from 'drizzle-orm/pg-core'
import type RoundingMode from '@/types/worktime/RoundingMode'
import worktime from './worktime'

// A single row (id 1) with the preferences of Worktime, shared by all users.
const settings = worktime.table(
  'settings',
  {
    id: integer().primaryKey().default(1),
    roundingMinutes: integer().notNull().default(0),
    roundingMode: text().$type<RoundingMode>().notNull().default('nearest'),
    senderName: text().notNull().default('Jonas Wanner'),
    senderAddress: text().notNull().default(''),
    senderEmail: text().notNull().default(''),
    senderWebsite: text().notNull().default('wanner.work')
  },
  (table) => [check('settings_single_row', sql`${table.id} = 1`)]
)

export default settings
