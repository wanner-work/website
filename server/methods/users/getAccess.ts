import { ORPCError } from '@orpc/server'
import { eq } from 'drizzle-orm'
import APPS from '@/constants/APPS'
import database from '../../database/database'
import { appAccess, user } from '../../database/schema'
import auth from '../../handlers/auth'

// Read from the database, not session claims: revocations apply to API keys too.
export default async function getAccess(userId: string) {
  const [found] = await database
    .select({
      role: user.role,
      banned: user.banned,
      banExpires: user.banExpires
    })
    .from(user)
    .where(eq(user.id, userId))

  if (
    !found ||
    (found.banned && (!found.banExpires || found.banExpires > new Date()))
  ) {
    throw new ORPCError('UNAUTHORIZED')
  }

  const permission = await auth.api.userHasPermission({
    body: { role: found.role, permissions: { user: ['set-role'] } }
  })
  const grants = await database
    .select({ appId: appAccess.appId })
    .from(appAccess)
    .where(eq(appAccess.userId, userId))
  return {
    role: found.role,
    apps: APPS.items
      .filter(
        (app) =>
          permission.success ||
          (app.id !== 'users' && grants.some((grant) => grant.appId === app.id))
      )
      .map((app) => app.id)
  }
}
