import { openapi } from '@orpc/openapi'
import { ORPCError, os } from '@orpc/server'
import { eq } from 'drizzle-orm'
import * as z from 'zod'
import database from '../../../database/database'
import { clients, projects } from '../../../database/schema'
import findProjects from '../../../methods/worktime/projects/findProjects'
import colorSchema from '../../../schemas/worktime/colorSchema'
import projectSchema from '../../../schemas/worktime/projectSchema'

const create = os
  .meta(openapi({ method: 'POST', summary: 'Create a project' }))
  .input(
    z.object({
      clientId: z.uuid().describe('The client the project belongs to.'),
      name: z.string().trim().min(1),
      color: colorSchema.optional()
    })
  )
  .output(projectSchema)
  .handler(async ({ input }) => {
    const [client] = await database
      .select({ id: clients.id })
      .from(clients)
      .where(eq(clients.id, input.clientId))

    if (!client) {
      throw new ORPCError('NOT_FOUND', { message: 'Kunde nicht gefunden.' })
    }

    const [row] = await database
      .insert(projects)
      .values(input)
      .returning({ id: projects.id })
    const [project] = await findProjects(database, {
      ids: [row!.id],
      includeArchived: true
    })

    return project!
  })

export default create
