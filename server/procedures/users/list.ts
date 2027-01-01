import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { asc } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { appAccess, user } from '../../database/schema'
import type Context from '../../interfaces/Context'
import getAccess from '../../methods/users/getAccess'
import userSchema from '../../schemas/userSchema'

const list = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'GET',
      summary: 'List users',
      description:
        'List the users of the admin. Worktime entries belong to one of them; filter worktime entries and reports by `userIds`.'
    })
  )
  .output(z.array(userSchema))
  .handler(async ({ context }) => {
    const access = await getAccess(context.user.id)
    if (!access.apps.length) {
      throw new ORPCError('FORBIDDEN', {
        message: 'Ask an admin for access to an app.'
      })
    }
    const people = await database
      .select({
        id: user.id,
        name: user.name,
        username: user.displayUsername,
        email: user.email,
        createdAt: user.createdAt,
        role: user.role
      })
      .from(user)
      .orderBy(asc(user.createdAt))

    if (access.role !== 'admin') {
      return people.map((person) => ({
        ...person,
        role: undefined
      }))
    }

    const grants = await database.select().from(appAccess)
    return people.map((person) => ({
      ...person,
      apps: grants
        .filter((grant) => grant.userId === person.id)
        .map((grant) => grant.appId)
    }))
  })

export default list
