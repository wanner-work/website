import SavedMark from '@/components/admin/settings/SavedMark'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Segmented from '@/components/admin/ui/Segmented'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import ROUNDING from '@/constants/worktime/ROUNDING'
import useSavedFeedback from '@/hooks/admin/useSavedFeedback'
import useSettings from '@/hooks/worktime/useSettings'
import type RoundingMode from '@/types/worktime/RoundingMode'

export default function RoundingSettings() {
  const { settings, update } = useSettings()
  const stepSaved = useSavedFeedback()
  const modeSaved = useSavedFeedback()

  if (!settings) {
    return null
  }

  const pendingStep =
    update.isPending && update.variables?.roundingMinutes !== undefined
  const pendingMode =
    update.isPending && update.variables?.roundingMode !== undefined

  const changeStep = (roundingMinutes: 0 | 5 | 10 | 15) => {
    void update
      .mutateAsync({ roundingMinutes })
      .then(stepSaved.mark, () => undefined)
  }

  const changeMode = (roundingMode: RoundingMode) => {
    void update
      .mutateAsync({ roundingMode })
      .then(modeSaved.mark, () => undefined)
  }

  return (
    <SettingsSection
      title="Rundung"
      info={
        <InfoTip label="Rundung">
          Gilt für alles, was ab jetzt gespeichert wird: beim Stoppen des Timers
          und beim Nachtragen. Die Dauer wird gerundet, der Start bleibt.
        </InfoTip>
      }
    >
      <SettingsRow
        label="Schritt"
        info={
          <SavedMark
            state={
              pendingStep ? 'pending' : stepSaved.saved ? 'saved' : undefined
            }
          />
        }
      >
        <Segmented
          label="Rundungsschritt"
          value={settings.roundingMinutes}
          onChange={(value) => changeStep(value as 0 | 5 | 10 | 15)}
          options={ROUNDING.steps.map((step) => ({
            value: step as 0 | 5 | 10 | 15,
            label: step === 0 ? 'Aus' : `${step} Min.`
          }))}
          className="max-md:flex max-md:w-full"
        />
      </SettingsRow>
      <SettingsRow
        label="Art"
        info={
          <>
            <InfoTip label="Art">
              Kaufmännisch rundet zum nächsten Schritt.
            </InfoTip>
            <SavedMark
              state={
                pendingMode ? 'pending' : modeSaved.saved ? 'saved' : undefined
              }
            />
          </>
        }
      >
        <Segmented
          label="Rundungsart"
          value={settings.roundingMode}
          onChange={changeMode}
          options={Object.entries(ROUNDING.modes).map(([value, label]) => ({
            value: value as RoundingMode,
            label
          }))}
          className="max-md:flex max-md:w-full"
        />
      </SettingsRow>
    </SettingsSection>
  )
}
