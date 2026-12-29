import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import ProjectsPage from '@/components/worktime/projects/ProjectsPage'
import prefetchProjectsPage from '@/methods/worktime/queries/prefetchProjectsPage'

export const Route = createFileRoute('/admin/worktime/projects')({
  validateSearch: z.object({
    archived: z.boolean().optional()
  }),
  loader: () => prefetchProjectsPage(),
  component: ProjectsPage
})
