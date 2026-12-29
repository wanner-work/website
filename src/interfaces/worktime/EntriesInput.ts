export default interface EntriesInput {
  from?: Date
  to?: Date
  clientIds?: string[]
  projectIds?: string[]
  userIds?: string[]
  search?: string
  limit?: number
}
