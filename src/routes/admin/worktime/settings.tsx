import { createFileRoute } from '@tanstack/react-router'
import SettingsPage from '@/components/worktime/settings/SettingsPage'
import prefetchSettingsPage from '@/methods/worktime/queries/prefetchSettingsPage'

export const Route = createFileRoute('/admin/worktime/settings')({
  loader: () => prefetchSettingsPage(),
  component: SettingsPage
})
