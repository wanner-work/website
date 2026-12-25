import { openapi } from '@orpc/openapi'
import { os } from '@orpc/server'
import * as z from 'zod'
import database from '../../../database/database'
import findProjects from '../../../methods/worktime/projects/findProjects'
import projectSchema from '../../../schemas/worktime/projectSchema'

const list = os
  .meta(
    openapi({
      method: 'GET',
      summary: 'List projects',
      description:
        'List projects with their client, sorted by client and name. Use the project id to start a timer or log time.'
    })
  )
  .input(
    z.object({
      clientId: z.uuid().optional().describe('Only projects of this client.'),
      includeArchived: z
        .boolean()
        .optional()
        .describe(
          'Also return archived projects and projects of archived clients.'
        )
    })
  )
  .output(z.array(projectSchema))
  .handler(({ input }) => findProjects(database, input))

export default list
