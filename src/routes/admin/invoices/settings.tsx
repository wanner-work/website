import { createFileRoute } from '@tanstack/react-router'
import SettingsPage from '@/components/invoices/settings/SettingsPage'

export const Route = createFileRoute('/admin/invoices/settings')({
  component: SettingsPage
})
