import type Address from '@/interfaces/clients/Address'
import type summarize from '../../methods/worktime/reports/summarize'
import type getSettings from '../../methods/worktime/settings/getSettings'
import type Entry from '../../types/worktime/Entry'

export default interface ReportData {
  settings: Awaited<ReturnType<typeof getSettings>>
  client: Address | null
  summary: ReturnType<typeof summarize>
  entries: Entry[]
  // Names of the people whose entries are in the report.
  people: string[]
  createdAt: Date
}
