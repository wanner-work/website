import { createFileRoute } from '@tanstack/react-router'
import Dashboard from '@/components/worktime/dashboard/Dashboard'

export const Route = createFileRoute('/admin/worktime/')({
  component: Dashboard
})
