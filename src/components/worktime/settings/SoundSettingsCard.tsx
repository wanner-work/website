import { play } from '@anaarsonist/ruido'
import { Volume2 } from 'lucide-react'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/worktime/ui/Button'
import Segmented from '@/components/worktime/ui/Segmented'
import SOUND from '@/constants/worktime/SOUND'
import useSoundSettings from '@/hooks/worktime/useSoundSettings'
import type SoundTheme from '@/types/worktime/SoundTheme'

// Interaction sounds by ruido (ruido.ana.sh), stored per browser.
export default function SoundSettingsCard() {
  const { settings, update } = useSoundSettings()

  return (
    <SettingsSection
      title="Sounds"
      description="Sounds von ruido, live mit Web Audio erzeugt. Gilt nur für diesen Browser."
      action={
        <Button
          size="sm"
          sound=""
          disabled={!settings.enabled}
          onClick={() => play('success', { emphasis: 'strong' })}
        >
          <Volume2 /> Probehören
        </Button>
      }
    >
      <SettingsRow
        label="Interaktionssounds"
        description="Klicks, Auswahl und Bestätigungen."
      >
        <Segmented
          label="Sounds"
          value={settings.enabled ? 'on' : 'off'}
          onChange={(value) => update({ enabled: value === 'on' })}
          options={[
            { value: 'on', label: 'An' },
            { value: 'off', label: 'Aus' }
          ]}
        />
      </SettingsRow>
      <SettingsRow label="Klang">
        <Segmented
          label="Klang"
          value={settings.theme}
          onChange={(theme) => update({ theme })}
          options={Object.entries(SOUND.themes).map(([value, label]) => ({
            value: value as SoundTheme,
            label
          }))}
        />
      </SettingsRow>
      <SettingsRow label="Lautstärke">
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={settings.volume}
          aria-label="Lautstärke"
          onChange={(event) => update({ volume: Number(event.target.value) })}
          className="w-56 accent-foreground"
        />
      </SettingsRow>
    </SettingsSection>
  )
}
