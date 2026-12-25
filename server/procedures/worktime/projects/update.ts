import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { projects } from '../../../database/schema'
import findProjects from '../../../methods/worktime/projects/findProjects'
import colorSchema from '../../../schemas/worktime/colorSchema'
import projectSchema from '../../../schemas/worktime/projectSchema'

const update = os
  .meta(
    openapi({
      method: 'PATCH',
      summary: 'Update a project',
      description: 'Change name, colour, client or archive state of a project.'
    })
  )
  .input(
    z.object({
      id: z.uuid(),
      clientId: z.uuid().optional(),
      name: z.string().trim().min(1).optional(),
      color: colorSchema.optional(),
      archived: z
        .boolean()
        .optional()
        .describe(
          'Archive (true) or restore (false). Archived projects are hidden from pickers but stay in reports.'
        )
    })
  )
  .output(projectSchema)
  .handler(async ({ input }) => {
    const { id, archived, ...values } = input
    const [row] = await database
      .update(projects)
      .set({
        ...values,
        ...(archived === undefined
          ? {}
          : { archivedAt: archived ? new Date() : null })
      })
      .where(eq(projects.id, id))
      .returning({ id: projects.id })

    if (!row) {
      throw new ORPCError('NOT_FOUND', { message: 'Projekt nicht gefunden.' })
    }

    const [project] = await findProjects(database, {
      ids: [id],
      includeArchived: true
    })

    return project!
  })

export default update
