export default interface ReportSearch {
  period?: 'week' | 'month' | 'year' | 'all' | 'custom'
  offset?: number
  from?: string
  to?: string
  clientId?: string
  projectId?: string
  userId?: string
}
