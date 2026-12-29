import type Bucket from '@/types/admin/Bucket'

export default interface SummaryInput {
  from: Date
  to: Date
  bucket?: Bucket
  clientIds?: string[]
  projectIds?: string[]
  userIds?: string[]
}
