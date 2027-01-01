// The entry of an app of the admin (src/constants/apps/<ID>.ts).
export default interface AdminApp {
  // Stable id: the route /admin/<id>, the `<id>/` domain folders, the router
  // namespace and MCP prefix (`<id>_*`) and the Postgres schema.
  id: string
  name: string
  to: string
  summary: string
  // Language of the interface.
  language: string
}
