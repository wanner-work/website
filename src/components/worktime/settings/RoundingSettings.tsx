import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Segmented from '@/components/worktime/ui/Segmented'
import ROUNDING from '@/constants/worktime/ROUNDING'
import useSettings from '@/hooks/worktime/useSettings'
import type RoundingMode from '@/types/worktime/RoundingMode'

export default function RoundingSettings() {
  const { settings, update } = useSettings()

  return (
    <SettingsSection
      title="Rundung"
      description="Gilt für alles, was ab jetzt gespeichert wird: beim Stoppen des Timers und beim Nachtragen. Die Dauer wird gerundet, der Start bleibt."
    >
      {settings && (
        <>
          <SettingsRow
            label="Schritt"
            description="Auf wie viele Minuten die Dauer gerundet wird."
          >
            <Segmented
              label="Rundungsschritt"
              value={settings.roundingMinutes}
              onChange={(roundingMinutes) => update.mutate({ roundingMinutes })}
              options={ROUNDING.steps.map((step) => ({
                value: step as 0 | 5 | 10 | 15,
                label: step === 0 ? 'Aus' : `${step} Min.`
              }))}
            />
          </SettingsRow>
          <SettingsRow
            label="Art"
            description="Kaufmännisch rundet zum nächsten Schritt."
          >
            <Segmented
              label="Rundungsart"
              value={settings.roundingMode}
              onChange={(roundingMode) => update.mutate({ roundingMode })}
              options={Object.entries(ROUNDING.modes).map(([value, label]) => ({
                value: value as RoundingMode,
                label
              }))}
            />
          </SettingsRow>
        </>
      )}
    </SettingsSection>
  )
}
