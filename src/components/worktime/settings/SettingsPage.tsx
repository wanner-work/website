import { useQuery } from '@tanstack/react-query'
import PageHeader from '@/components/admin/ui/PageHeader'
import settingsQuery from '@/methods/worktime/queries/settingsQuery'
import RoundingSettings from './RoundingSettings'
import SenderSettings from './SenderSettings'
import SettingsSkeleton from './SettingsSkeleton'

export default function SettingsPage() {
  const settings = useQuery(settingsQuery())

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Einstellungen" />
      {settings.isPending ? (
        <SettingsSkeleton />
      ) : (
        <div className="border-b border-line">
          <RoundingSettings />
          <SenderSettings />
        </div>
      )}
    </div>
  )
}
