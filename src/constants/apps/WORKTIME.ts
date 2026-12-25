import TimerChip from '@/components/worktime/timer/TimerChip'
import WorktimePreview from '@/components/worktime/WorktimePreview'
import type AdminApp from '@/interfaces/admin/AdminApp'

const WORKTIME: AdminApp = {
  id: 'worktime',
  name: 'Worktime',
  to: '/admin/worktime',
  summary:
    'Time tracking for clients and projects: a timer, manual entries, reports and a PDF for every client.',
  tags: ['Timer', 'Reports', 'PDF', 'MCP'],
  language: 'German',
  preview: WorktimePreview,
  indicator: TimerChip
}

export default WORKTIME
