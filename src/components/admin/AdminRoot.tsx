import TooltipProvider from '@/components/admin/ui/tooltip/TooltipProvider'
import AdminLayout from './AdminLayout'

// The admin frame plus the one TooltipProvider that all floating tips
// share: tooltips, info tips and the close button of dialogs.
export default function AdminRoot() {
  return (
    <TooltipProvider>
      <AdminLayout />
    </TooltipProvider>
  )
}
