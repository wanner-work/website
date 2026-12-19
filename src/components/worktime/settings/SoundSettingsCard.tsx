import { play } from '@anaarsonist/ruido'
import { Volume2 } from 'lucide-react'
import Button from '@/components/worktime/ui/Button'
import Card from '@/components/worktime/ui/Card'
import CardHeader from '@/components/worktime/ui/CardHeader'
import Segmented from '@/components/worktime/ui/Segmented'
import SOUND from '@/constants/worktime/SOUND'
import useSoundSettings from '@/hooks/worktime/useSoundSettings'
import type SoundTheme from '@/types/worktime/SoundTheme'

// Interaction sounds by ruido (ruido.ana.sh), stored per browser.
export default function SoundSettingsCard() {
  const { settings, update } = useSoundSettings()

  return (
    <Card>
      <CardHeader title="Sounds">
        <Button
          size="sm"
          variant="ghost"
          sound=""
          disabled={!settings.enabled}
          onClick={() => play('success', { emphasis: 'strong' })}
        >
          <Volume2 /> Probehören
        </Button>
      </CardHeader>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm">Interaktionssounds</span>
          <Segmented
            label="Sounds"
            value={settings.enabled ? 'on' : 'off'}
            onChange={(value) => update({ enabled: value === 'on' })}
            options={[
              { value: 'on', label: 'An' },
              { value: 'off', label: 'Aus' }
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm">Klang</span>
          <Segmented
            label="Klang"
            value={settings.theme}
            onChange={(theme) => update({ theme })}
            options={Object.entries(SOUND.themes).map(([value, label]) => ({
              value: value as SoundTheme,
              label
            }))}
          />
        </div>
        <label className="flex items-center justify-between gap-6">
          <span className="text-sm">Lautstärke</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.volume}
            onChange={(event) => update({ volume: Number(event.target.value) })}
            className="w-56 accent-foreground"
          />
        </label>
        <p className="text-xs text-faint">
          Sounds von ruido, live mit Web Audio erzeugt.
        </p>
      </div>
    </Card>
  )
}
