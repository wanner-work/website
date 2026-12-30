import PushupsPreview from '@/components/pushups/PushupsPreview'
import type AdminApp from '@/interfaces/admin/AdminApp'

const PUSHUPS: AdminApp = {
  id: 'pushups',
  name: 'Push-ups',
  to: '/admin/pushups',
  summary:
    'A daily push-up challenge: one more every day, sets logged over the day, everyone’s progress side by side.',
  language: 'German',
  preview: PushupsPreview
}

export default PUSHUPS
