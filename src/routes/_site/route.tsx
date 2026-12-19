import { createFileRoute } from '@tanstack/react-router'
import Application from '@/components/Application'
import NotFoundPage from '@/components/layout/NotFoundPage'

export const Route = createFileRoute('/_site')({
  component: Application,
  notFoundComponent: NotFoundPage
})
