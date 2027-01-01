import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { asc, eq, inArray } from 'drizzle-orm'
import * as z from 'zod'
import getDayKey from '@/methods/pushups/days/getDayKey'
import shiftDay from '@/methods/pushups/days/shiftDay'
import database from '../../../database/database'
import { challenges, reactions, user } from '../../../database/schema'
import type Context from '../../../interfaces/Context'
import reactionKindSchema from '../../../schemas/pushups/reactionKindSchema'

const list = os
  .$context<Context>()
  .meta(
    openapi({
      method: 'GET',
      summary: 'List recent push-up reactions',
      description:
        'Reactions for today and yesterday in Europe/Zurich. Sender names are only included for reactions you received.'
    })
  )
  .output(
    z.array(
      z.object({
        id: z.uuid(),
        challengeId: z.uuid(),
        day: z.iso.date(),
        kind: reactionKindSchema,
        mine: z.boolean(),
        sender: z.string().nullable()
      })
    )
  )
  .handler(async ({ context }) => {
    const today = getDayKey(new Date())
    const rows = await database
      .select({
        id: reactions.id,
        challengeId: reactions.challengeId,
        day: reactions.day,
        kind: reactions.kind,
        senderId: reactions.userId,
        senderName: user.name,
        recipientId: challenges.userId
      })
      .from(reactions)
      .innerJoin(challenges, eq(challenges.id, reactions.challengeId))
      .innerJoin(user, eq(user.id, reactions.userId))
      .where(inArray(reactions.day, [today, shiftDay(today, -1)]))
      .orderBy(asc(reactions.createdAt), asc(reactions.id))

    return rows.map((row) => ({
      id: row.id,
      challengeId: row.challengeId,
      day: row.day,
      kind: row.kind,
      mine: row.senderId === context.user.id,
      sender: row.recipientId === context.user.id ? row.senderName : null
    }))
  })

export default list
