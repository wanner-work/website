import type SummaryInput from '@/interfaces/worktime/SummaryInput'

// The input for the all-time totals of every project and client on the
// projects page.
export default function getProjectTotalsInput(): SummaryInput {
  return {
    from: new Date(2000, 0, 1),
    to: new Date(2100, 0, 1),
    bucket: 'month'
  }
}
