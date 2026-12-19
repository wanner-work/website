import { createRootRoute, Outlet } from '@tanstack/react-router'
import NotFoundFrame from '@/components/layout/NotFoundFrame'

export const Route = createRootRoute({
  component: Outlet,
  notFoundComponent: NotFoundFrame
})
