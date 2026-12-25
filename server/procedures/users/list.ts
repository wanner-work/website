import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { asc } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { user } from '../../database/schema'
import userSchema from '../../schemas/userSchema'

const list = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'List users',
      description:
        'List the users of the admin. Worktime entries belong to one of them; filter worktime entries and reports by `userIds`.'
    })
  )
  .output(z.array(userSchema))
  .handler(() =>
    database
      .select({
        id: user.id,
        name: user.name,
        username: user.displayUsername,
        email: user.email,
        createdAt: user.createdAt
      })
      .from(user)
      .orderBy(asc(user.createdAt))
  )

export default list
