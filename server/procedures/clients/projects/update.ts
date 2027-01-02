import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { and, eq, ne } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { bills, projects } from '../../../database/schema'
import findProjects from '../../../methods/clients/projects/findProjects'
import requireClient from '../../../methods/clients/requireClient'
import colorSchema from '../../../schemas/clients/colorSchema'
import projectSchema from '../../../schemas/clients/projectSchema'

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

    if (values.clientId) {
      await requireClient(database, values.clientId)

      // An invoice and its project always belong to the same client.
      const [bill] = await database
        .select({ id: bills.id })
        .from(bills)
        .where(
          and(eq(bills.projectId, id), ne(bills.clientId, values.clientId))
        )
        .limit(1)

      if (bill) {
        throw new ORPCError('CONFLICT', {
          message:
            'Auf dem Projekt sind Rechnungen erfasst. Es kann nicht zu einem anderen Kunden wechseln.'
        })
      }
    }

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
