import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Input from '@/components/worktime/ui/Input'
import Textarea from '@/components/worktime/ui/Textarea'
import useSettings from '@/hooks/worktime/useSettings'
import type SenderField from '@/types/worktime/SenderField'

// The sender block of the PDF report. Every field saves when it loses focus.
export default function SenderSettings() {
  const { settings, update } = useSettings()

  if (!settings) {
    return <SettingsSection title="Absender">{null}</SettingsSection>
  }

  const save = (field: SenderField, value: string) => {
    if (value !== settings[field]) {
      update.mutate({ [field]: value })
    }
  }

  return (
    <SettingsSection
      title="Absender"
      description="Steht oben rechts auf jedem PDF-Rapport. Felder werden beim Verlassen gespeichert."
    >
      <SettingsRow label="Name">
        <Input
          aria-label="Name"
          defaultValue={settings.senderName}
          onBlur={(event) => save('senderName', event.target.value)}
          className="sm:w-72"
        />
      </SettingsRow>
      <SettingsRow label="Website">
        <Input
          aria-label="Website"
          defaultValue={settings.senderWebsite}
          onBlur={(event) => save('senderWebsite', event.target.value)}
          className="sm:w-72"
        />
      </SettingsRow>
      <SettingsRow label="E-Mail">
        <Input
          type="email"
          aria-label="E-Mail"
          defaultValue={settings.senderEmail}
          onBlur={(event) => save('senderEmail', event.target.value)}
          className="sm:w-72"
        />
      </SettingsRow>
      <SettingsRow label="Adresse" description="Eine Zeile pro Zeile im PDF.">
        <Textarea
          aria-label="Adresse"
          defaultValue={settings.senderAddress}
          placeholder={'Strasse 1\n9000 St. Gallen'}
          onBlur={(event) => save('senderAddress', event.target.value)}
          className="sm:w-72"
        />
      </SettingsRow>
    </SettingsSection>
  )
}
