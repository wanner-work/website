import { boolean, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

// Tables of Better Auth (server/handlers/auth.ts): the admin account with
// its username, sessions, password, passkeys and API keys.
const user = pgTable('user', {
  id: text().primaryKey(),
  name: text().notNull(),
  role: text({ enum: ['admin', 'normal'] })
    .notNull()
    .default('normal'),
  banned: boolean().default(false),
  banReason: text(),
  banExpires: timestamp({ withTimezone: true }),
  email: text().notNull().unique(),
  emailVerified: boolean().notNull().default(false),
  image: text(),
  username: text().unique(),
  displayUsername: text(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
})

export default user
