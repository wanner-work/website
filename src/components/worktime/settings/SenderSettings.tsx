import SavedMark from '@/components/admin/settings/SavedMark'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Input from '@/components/admin/ui/Input'
import Textarea from '@/components/admin/ui/Textarea'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import useSavedFeedback from '@/hooks/admin/useSavedFeedback'
import useSettings from '@/hooks/worktime/useSettings'
import type SenderField from '@/types/worktime/SenderField'

const FIELDS: {
  field: SenderField
  label: string
  type?: string
  placeholder?: string
  multiline?: boolean
  info?: string
}[] = [
  { field: 'senderName', label: 'Name' },
  { field: 'senderWebsite', label: 'Website' },
  { field: 'senderEmail', label: 'E-Mail', type: 'email' },
  {
    field: 'senderAddress',
    label: 'Adresse',
    multiline: true,
    placeholder: 'Strasse 1\n9000 St. Gallen',
    info: 'Eine Zeile pro Zeile im PDF.'
  }
]

// The sender block of the PDF report. Every field saves when it loses focus
// and shows a quiet check beside its label while it saves and after it did.
export default function SenderSettings() {
  const { settings, update } = useSettings()
  const nameMark = useSavedFeedback()
  const websiteMark = useSavedFeedback()
  const emailMark = useSavedFeedback()
  const addressMark = useSavedFeedback()
  const marks = {
    senderName: nameMark,
    senderWebsite: websiteMark,
    senderEmail: emailMark,
    senderAddress: addressMark
  }

  if (!settings) {
    return null
  }

  const pendingField =
    update.isPending && update.variables
      ? FIELDS.map((item) => item.field).find(
          (field) => update.variables?.[field] !== undefined
        )
      : undefined

  const save = (field: SenderField, value: string) => {
    if (value === settings[field]) {
      return
    }

    const patch: Partial<Record<SenderField, string>> = { [field]: value }

    void update.mutateAsync(patch).then(marks[field].mark, () => undefined)
  }

  return (
    <SettingsSection
      title="Absender"
      info={
        <InfoTip label="Absender">
          Steht oben rechts auf jedem PDF-Rapport. Felder werden beim Verlassen
          gespeichert.
        </InfoTip>
      }
    >
      {FIELDS.map((item) => {
        const state =
          pendingField === item.field
            ? 'pending'
            : marks[item.field].saved
              ? 'saved'
              : undefined

        return (
          <SettingsRow
            key={item.field}
            label={item.label}
            info={
              <>
                {item.info && <InfoTip label={item.label}>{item.info}</InfoTip>}
                <SavedMark state={state} />
              </>
            }
          >
            <div className="w-full sm:w-72">
              {item.multiline ? (
                <Textarea
                  aria-label={item.label}
                  defaultValue={settings[item.field]}
                  placeholder={item.placeholder}
                  onBlur={(event) => save(item.field, event.target.value)}
                />
              ) : (
                <Input
                  type={item.type}
                  aria-label={item.label}
                  defaultValue={settings[item.field]}
                  placeholder={item.placeholder}
                  onBlur={(event) => save(item.field, event.target.value)}
                />
              )}
            </div>
          </SettingsRow>
        )
      })}
    </SettingsSection>
  )
}
