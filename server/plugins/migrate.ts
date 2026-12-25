import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { definePlugin } from 'nitro'
import DATABASE from '../constants/DATABASE'
import database from '../database/database'
import adoptEntries from '../methods/entries/adoptEntries'

// Applies pending migrations once when the server starts, so a fresh
// database is ready without a separate step. On Vercel every cold start would
// run it and the function has no migrations folder: there the build migrates
// (`buildCommand` in vercel.json).
export default definePlugin(async () => {
  if (process.env.VERCEL) {
    return
  }

  try {
    await migrate(database, { migrationsFolder: DATABASE.migrations })
    await adoptEntries()
  } catch (error) {
    console.error(
      '[worktime] Migrationen fehlgeschlagen. Läuft die Datenbank? (docker compose up -d)',
      error
    )
  }
})
