import orpc from '@/api/orpc'
import type ProjectsInput from '@/interfaces/worktime/ProjectsInput'
import type QueryOptions from '@/types/worktime/QueryOptions'
import cleanInput from './cleanInput'

// Options for `worktime.projects.list`: the project catalog with clients.
export default function projectsQuery(
  input: ProjectsInput = {},
  options: QueryOptions = {}
) {
  return orpc.worktime.projects.list.queryOptions({
    input: cleanInput(input),
    staleTime: options.staleTime ?? 300_000,
    ...(options.background ? { meta: { background: true } } : {})
  })
}
