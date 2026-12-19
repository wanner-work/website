import PageHeader from '@/components/worktime/ui/PageHeader'
import McpSettings from './McpSettings'
import RoundingSettings from './RoundingSettings'
import SenderSettings from './SenderSettings'
import SoundSettingsCard from './SoundSettingsCard'

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Einstellungen" />
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
        <RoundingSettings />
        <SenderSettings />
        <SoundSettingsCard />
        <McpSettings />
      </div>
    </div>
  )
}
