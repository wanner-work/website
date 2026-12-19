import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import { isNull } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../database/database'
import { entries } from '../../database/schema'

const discard = os
  .meta(
    openapi({
      method: 'POST',
      summary: 'Discard the running timer',
      description:
        'Throw away the running timer without saving its time. Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .output(z.object({ discarded: z.boolean() }))
  .handler(async () => {
    const rows = await database
      .delete(entries)
      .where(isNull(entries.endedAt))
      .returning({ id: entries.id })

    return { discarded: rows.length > 0 }
  })

export default discard
