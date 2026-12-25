import { mcp } from '@orpc/mcp'
import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { entries } from '../../../database/schema'

const remove = os
  .meta(
    openapi({
      method: 'DELETE',
      summary: 'Delete a time entry',
      description:
        'Permanently delete a time entry (also the running timer). Ask the user to confirm first.'
    })
  )
  .meta(mcp.tool({ annotations: { destructiveHint: true } }))
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => {
    const [row] = await database
      .delete(entries)
      .where(eq(entries.id, input.id))
      .returning({ id: entries.id })

    if (!row) {
      throw new ORPCError('NOT_FOUND', { message: 'Eintrag nicht gefunden.' })
    }

    return row
  })

export default remove
