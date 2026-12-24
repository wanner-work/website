import auth from '../../handlers/auth'
import type CurrentUser from '../../interfaces/CurrentUser'

// The user of a signed-in browser (session cookie), or null.
export default async function findSessionUser(
  request: Request
): Promise<CurrentUser | null> {
  const session = await auth.api.getSession({ headers: request.headers })

  return session ? { id: session.user.id, name: session.user.name } : null
}
