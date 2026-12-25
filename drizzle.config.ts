import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  schema: './server/database/schema',
  out: './server/database/migrations',
  casing: 'snake_case',
  // Migrations use the direct connection (Neon: without the pooler) when
  // there is one.
  dbCredentials: {
    url:
      process.env.DATABASE_URL_UNPOOLED ??
      process.env.DATABASE_URL ??
      'postgres://worktime:worktime@127.0.0.1:54310/worktime'
  }
})
