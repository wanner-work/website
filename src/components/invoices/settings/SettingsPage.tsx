import SettingsSection from '@/components/admin/settings/SettingsSection'
import PageHeader from '@/components/admin/ui/PageHeader'
import Skeleton from '@/components/admin/ui/Skeleton'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import useInvoiceSettings from '@/hooks/invoices/useInvoiceSettings'
import formatGroups from '@/methods/invoices/format/formatGroups'
import isIban from '@/methods/invoices/iban/isIban'
import SettingField from './SettingField'

const ADDRESS = [
  { field: 'name', label: 'Name', maxLength: 70 },
  { field: 'street', label: 'Strasse', maxLength: 70 },
  { field: 'houseNumber', label: 'Nr.', maxLength: 16 },
  { field: 'postalCode', label: 'PLZ', maxLength: 16 },
  { field: 'city', label: 'Ort', maxLength: 35 },
  { field: 'email', label: 'E-Mail', type: 'email' },
  { field: 'website', label: 'Website' }
] as const

// Who sends the invoices and where the money goes.
export default function SettingsPage() {
  const { settings, update } = useInvoiceSettings()

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Einstellungen" />
      {settings ? (
        <div className="border-b border-line">
          <SettingsSection
            title="Absender"
            info={
              <InfoTip label="Absender">
                Steht auf der Rechnung und im Zahlteil. Ausgestellte Rechnungen
                ändern sich nicht mehr.
              </InfoTip>
            }
          >
            {ADDRESS.map(({ field, ...item }) => (
              <SettingField
                key={field}
                {...item}
                value={settings[field]}
                onSave={(value) => update.mutateAsync({ [field]: value })}
              />
            ))}
          </SettingsSection>
          <SettingsSection title="Zahlung">
            <SettingField
              label="IBAN"
              info="Deine normale IBAN. Der Name oben muss zum Konto passen."
              value={formatGroups(settings.iban)}
              validate={(value) =>
                value === '' || isIban(value)
                  ? undefined
                  : 'Das ist keine gültige Schweizer IBAN.'
              }
              onSave={(iban) => update.mutateAsync({ iban })}
            />
            <SettingField
              label="Zahlungsfrist in Tagen"
              value={String(settings.dueDays)}
              validate={(value) =>
                /^\d{1,3}$/.test(value) && Number(value) <= 365
                  ? undefined
                  : 'Gib eine Zahl von 0 bis 365 ein.'
              }
              onSave={(value) => update.mutateAsync({ dueDays: Number(value) })}
            />
          </SettingsSection>
        </div>
      ) : (
        <Skeleton className="h-96" />
      )}
    </div>
  )
}
