import PageHeader from '@/components/worktime/ui/PageHeader'
import McpSettings from './McpSettings'
import RoundingSettings from './RoundingSettings'
import SenderSettings from './SenderSettings'
import SoundSettingsCard from './SoundSettingsCard'

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Einstellungen" />
      <div className="border-b border-line">
        <RoundingSettings />
        <SenderSettings />
        <SoundSettingsCard />
        <McpSettings />
      </div>
    </div>
  )
}
