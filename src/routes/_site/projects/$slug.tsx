import { createFileRoute, notFound } from '@tanstack/react-router'
import ProjectPage from '@/components/projects/ProjectPage'
import getProject from '@/methods/projects/getProject'

export const Route = createFileRoute('/_site/projects/$slug')({
  beforeLoad: ({ params }) => {
    if (!getProject(params.slug)) {
      throw notFound()
    }
  },
  component: ProjectPage
})
