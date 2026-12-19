import { createFileRoute } from '@tanstack/react-router'
import ProjectsPage from '@/components/worktime/projects/ProjectsPage'

export const Route = createFileRoute('/admin/worktime/projects')({
  component: ProjectsPage
})
