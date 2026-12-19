import { createFileRoute } from '@tanstack/react-router'
import SettingsPage from '@/components/worktime/settings/SettingsPage'

export const Route = createFileRoute('/admin/worktime/settings')({
  component: SettingsPage
})
