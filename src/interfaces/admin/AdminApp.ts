import type { ComponentType } from 'react'

// The entry of an app of the admin (src/constants/apps/<ID>.ts).
export default interface AdminApp {
  // Stable id: the route /admin/<id>, the `<id>/` domain folders, the router
  // namespace and MCP prefix (`<id>_*`) and the Postgres schema.
  id: string
  name: string
  to: string
  summary: string
  tags: string[]
  // Language of the interface.
  language: string
  // The live cover of its card on /admin.
  preview: ComponentType
  // Shown in the admin header on every page while signed in, e.g. a running
  // timer. Keep it small and render nothing when there is nothing to show.
  indicator?: ComponentType
}
