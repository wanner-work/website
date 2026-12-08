import { createRootRoute } from '@tanstack/react-router'
import Application from '@/components/Application'
import NotFoundPage from '@/components/layout/NotFoundPage'

export const Route = createRootRoute({
  component: Application,
  notFoundComponent: NotFoundPage
})
