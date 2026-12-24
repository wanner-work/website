import { useState } from 'react'
import Button from '@/components/worktime/ui/Button'
import Field from '@/components/worktime/ui/Field'
import Input from '@/components/worktime/ui/Input'
import Textarea from '@/components/worktime/ui/Textarea'
import useCatalogMutations from '@/hooks/worktime/useCatalogMutations'
import type ClientItem from '@/types/worktime/ClientItem'

interface Props {
  client?: ClientItem
  onDone: () => void
}

export default function ClientForm({ client, onDone }: Props) {
  const { createClient, updateClient } = useCatalogMutations()
  const [name, setName] = useState(client?.name ?? '')
  const [address, setAddress] = useState(client?.address ?? '')
  const pending = createClient.isPending || updateClient.isPending

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()

        const options = { onSuccess: onDone }

        if (client) {
          updateClient.mutate({ id: client.id, name, address }, options)
        } else {
          createClient.mutate({ name, address }, options)
        }
      }}
    >
      <Field label="Name">
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Muster AG"
          required
          data-autofocus
        />
      </Field>
      <Field label="Adresse" hint="Erscheint auf dem PDF-Rapport.">
        <Textarea
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          placeholder={'Bahnhofstrasse 1\n8001 Zürich'}
        />
      </Field>
      <div className="mt-2 flex justify-end">
        <Button
          type="submit"
          variant="primary"
          sound=""
          disabled={!name.trim() || pending}
        >
          {client ? 'Speichern' : 'Kunde anlegen'}
        </Button>
      </div>
    </form>
  )
}
