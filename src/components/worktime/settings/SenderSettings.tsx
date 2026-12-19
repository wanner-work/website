import Button from '@/components/worktime/ui/Button'
import Card from '@/components/worktime/ui/Card'
import CardHeader from '@/components/worktime/ui/CardHeader'
import Field from '@/components/worktime/ui/Field'
import Input from '@/components/worktime/ui/Input'
import Textarea from '@/components/worktime/ui/Textarea'
import useSettings from '@/hooks/worktime/useSettings'

// The sender block of the PDF report.
export default function SenderSettings() {
  const { settings, update } = useSettings()

  return (
    <Card>
      <CardHeader title="Absender auf dem Rapport" />
      {settings && (
        <form
          key={JSON.stringify(settings)}
          className="grid grid-cols-2 gap-4"
          onSubmit={(event) => {
            event.preventDefault()

            const form = new FormData(event.currentTarget)
            const read = (name: string) => {
              const value = form.get(name)

              return typeof value === 'string' ? value : ''
            }

            update.mutate({
              senderName: read('senderName'),
              senderAddress: read('senderAddress'),
              senderEmail: read('senderEmail'),
              senderWebsite: read('senderWebsite')
            })
          }}
        >
          <Field label="Name">
            <Input name="senderName" defaultValue={settings.senderName} />
          </Field>
          <Field label="Website">
            <Input name="senderWebsite" defaultValue={settings.senderWebsite} />
          </Field>
          <Field label="Adresse" className="col-span-2">
            <Textarea
              name="senderAddress"
              defaultValue={settings.senderAddress}
              placeholder={'Strasse 1\n9000 St. Gallen'}
            />
          </Field>
          <Field label="E-Mail" className="col-span-2">
            <Input
              type="email"
              name="senderEmail"
              defaultValue={settings.senderEmail}
            />
          </Field>
          <div className="col-span-2 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              sound=""
              disabled={update.isPending}
            >
              Speichern
            </Button>
          </div>
        </form>
      )}
    </Card>
  )
}
