import orpc from '@/api/orpc'
import type ProjectsInput from '@/interfaces/clients/ProjectsInput'
import cleanInput from '@/methods/admin/queries/cleanInput'
import type QueryOptions from '@/types/admin/QueryOptions'

// Options for `clients.projects.list`: the project catalog with clients.
// Refreshes whenever the tab is opened again, like the clients.
export default function projectsQuery(
  input: ProjectsInput = {},
  options: QueryOptions = {}
) {
  return orpc.clients.projects.list.queryOptions({
    input: cleanInput(input),
    staleTime: options.staleTime ?? 300_000,
    refetchOnWindowFocus: 'always',
    ...(options.background ? { meta: { background: true } } : {})
  })
}
