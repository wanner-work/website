import { play } from '@anaarsonist/ruido'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/admin/ui/Button'
import Segmented from '@/components/admin/ui/Segmented'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import SOUND from '@/constants/admin/SOUND'
import useSoundSettings from '@/hooks/admin/useSoundSettings'
import type SoundTheme from '@/types/admin/SoundTheme'

// Global interaction sounds by ruido (ruido.ana.sh), stored per browser.
export default function SoundSettings() {
  const { settings, update } = useSoundSettings()

  return (
    <SettingsSection
      title="Sounds"
      info={
        <InfoTip label="Sounds">
          Sounds by ruido, generated live with Web Audio, for clicks, choices
          and confirmations. Applies to this browser only.
        </InfoTip>
      }
      action={
        <Button
          size="sm"
          sound=""
          disabled={!settings.enabled}
          onClick={() => play('success', { emphasis: 'strong' })}
        >
          Play sample
        </Button>
      }
    >
      <SettingsRow label="Enabled">
        <Segmented
          label="Sounds"
          value={settings.enabled ? 'on' : 'off'}
          onChange={(value) => update({ enabled: value === 'on' })}
          options={[
            { value: 'on', label: 'On' },
            { value: 'off', label: 'Off' }
          ]}
        />
      </SettingsRow>
      <SettingsRow label="Theme">
        <Segmented
          label="Theme"
          value={settings.theme}
          onChange={(theme) => update({ theme })}
          options={Object.entries(SOUND.themes).map(([value, label]) => ({
            value: value as SoundTheme,
            label
          }))}
        />
      </SettingsRow>
      <SettingsRow label="Volume">
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={settings.volume}
          aria-label="Volume"
          onChange={(event) => update({ volume: Number(event.target.value) })}
          className="h-11 w-full cursor-pointer appearance-none bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:w-56 [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-foreground [&::-moz-range-track]:h-0.5 [&::-moz-range-track]:bg-line [&::-webkit-slider-runnable-track]:h-0.5 [&::-webkit-slider-runnable-track]:bg-line [&::-webkit-slider-thumb]:mt-[-5px] [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-foreground"
        />
      </SettingsRow>
    </SettingsSection>
  )
}
