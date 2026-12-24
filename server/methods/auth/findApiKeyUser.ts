import { eq } from 'drizzle-orm'
import database from '../../database/database'
import { user } from '../../database/schema'
import auth from '../../handlers/auth'
import type CurrentUser from '../../interfaces/CurrentUser'
import readApiKey from './readApiKey'

// The owner of a valid, enabled API key in the request, or null.
export default async function findApiKeyUser(
  request: Request
): Promise<CurrentUser | null> {
  const key = readApiKey(request)

  if (!key) {
    return null
  }

  const result = await auth.api.verifyApiKey({ body: { key } })

  if (!result.valid || !result.key) {
    return null
  }

  const [owner] = await database
    .select({ id: user.id, name: user.name })
    .from(user)
    .where(eq(user.id, result.key.referenceId))

  return owner ?? null
}
