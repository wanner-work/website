import ClientsPreview from '@/components/clients/ClientsPreview'
import InvoicesPreview from '@/components/invoices/InvoicesPreview'
import PushupsPreview from '@/components/pushups/PushupsPreview'
import UsersPreview from '@/components/users/UsersPreview'
import TimerChip from '@/components/worktime/timer/TimerChip'
import WorktimePreview from '@/components/worktime/WorktimePreview'
import type AppView from '@/interfaces/admin/AppView'

// UI only. APPS and its entries must stay safe to import from the server.
const APP_VIEWS: Record<string, AppView> = {
  worktime: { preview: WorktimePreview, indicator: TimerChip },
  pushups: { preview: PushupsPreview },
  invoices: { preview: InvoicesPreview },
  clients: { preview: ClientsPreview },
  users: { preview: UsersPreview }
}

export default APP_VIEWS
