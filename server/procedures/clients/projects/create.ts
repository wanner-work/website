import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import { projects } from '../../../database/schema'
import findProjects from '../../../methods/clients/projects/findProjects'
import requireClient from '../../../methods/clients/requireClient'
import colorSchema from '../../../schemas/clients/colorSchema'
import projectSchema from '../../../schemas/clients/projectSchema'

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
    await requireClient(database, input.clientId)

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
