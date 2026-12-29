export default interface EntriesSearch {
  period?: 'week' | 'month' | 'year' | 'all' | 'custom'
  offset?: number
  from?: string
  to?: string
  projectId?: string
  clientId?: string
  userId?: string
  search?: string
}
