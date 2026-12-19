import Card from '@/components/worktime/ui/Card'
import CardHeader from '@/components/worktime/ui/CardHeader'
import Segmented from '@/components/worktime/ui/Segmented'
import ROUNDING from '@/constants/worktime/ROUNDING'
import useSettings from '@/hooks/worktime/useSettings'
import type RoundingMode from '@/types/worktime/RoundingMode'

export default function RoundingSettings() {
  const { settings, update } = useSettings()

  return (
    <Card>
      <CardHeader title="Rundung" />
      <p className="mb-5 text-sm text-muted">
        Gilt für alles, was ab jetzt gespeichert wird: beim Stoppen des Timers
        und beim Nachtragen. Die Dauer wird gerundet, der Start bleibt.
      </p>
      {settings && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm">Schritt</span>
            <Segmented
              label="Rundungsschritt"
              value={settings.roundingMinutes}
              onChange={(roundingMinutes) => update.mutate({ roundingMinutes })}
              options={ROUNDING.steps.map((step) => ({
                value: step as 0 | 5 | 10 | 15,
                label: step === 0 ? 'Aus' : `${step} Min.`
              }))}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm">Art</span>
            <Segmented
              label="Rundungsart"
              value={settings.roundingMode}
              onChange={(roundingMode) => update.mutate({ roundingMode })}
              options={Object.entries(ROUNDING.modes).map(([value, label]) => ({
                value: value as RoundingMode,
                label
              }))}
            />
          </div>
        </div>
      )}
    </Card>
  )
}
