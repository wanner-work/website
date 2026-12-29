import type BoundsInput from '@/interfaces/worktime/BoundsInput'

interface Search {
  clientId?: string
  projectId?: string
  userId?: string
}

// The bounds query input for the filters of the reports or entries page.
export default function getBoundsInput(search: Search): BoundsInput {
  return {
    clientIds: search.clientId ? [search.clientId] : undefined,
    projectIds: search.projectId ? [search.projectId] : undefined,
    userIds: search.userId ? [search.userId] : undefined
  }
}
