import { useEffect, useState } from 'react'
import Button from '@/components/admin/ui/Button'
import DialogBody from '@/components/admin/ui/dialog/DialogBody'
import DialogFooter from '@/components/admin/ui/dialog/DialogFooter'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import Textarea from '@/components/admin/ui/Textarea'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import useCatalogMutations from '@/hooks/worktime/useCatalogMutations'
import type ClientItem from '@/types/worktime/ClientItem'

interface Props {
  client?: ClientItem
  onDone: () => void
  onSavingChange?: (saving: boolean) => void
}

export default function ClientForm({ client, onDone, onSavingChange }: Props) {
  const { createClient, updateClient, removeClient } = useCatalogMutations()
  const [name, setName] = useState(client?.name ?? '')
  const [address, setAddress] = useState(client?.address ?? '')
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const savingForm =
    createClient.isPending ||
    (updateClient.isPending && updateClient.variables?.archived === undefined)
  const archiving =
    updateClient.isPending && updateClient.variables?.archived !== undefined
  const deleting = removeClient.isPending
  const busy = savingForm || archiving || deleting

  useEffect(() => {
    onSavingChange?.(busy)
  }, [busy, onSavingChange])

  const save = () => {
    const request = client
      ? updateClient.mutateAsync({ id: client.id, name, address })
      : createClient.mutateAsync({ name, address })

    void request.then(onDone, () => undefined)
  }

  const archive = () => {
    if (!client) {
      return
    }

    void updateClient
      .mutateAsync({ id: client.id, archived: !client.archivedAt })
      .then(onDone, () => undefined)
  }

  const remove = () => {
    if (!client) {
      return
    }

    void removeClient
      .mutateAsync({ id: client.id })
      .then(onDone, () => undefined)
  }

  if (confirmingDelete && client) {
    return (
      <form
        className="flex min-h-0 flex-1 flex-col"
        onSubmit={(event) => {
          event.preventDefault()
          remove()
        }}
      >
        <DialogBody>
          <p className="text-sm">«{client.name}» endgültig löschen?</p>
        </DialogBody>
        <DialogFooter>
          <Button
            disabled={deleting}
            onClick={() => setConfirmingDelete(false)}
          >
            Abbrechen
          </Button>
          <Button type="submit" variant="danger" sound="" pending={deleting}>
            Löschen
          </Button>
        </DialogFooter>
      </form>
    )
  }

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(event) => {
        event.preventDefault()
        save()
      }}
    >
      <DialogBody>
        <div className="flex flex-col gap-4">
          <Field label="Name">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Muster AG"
              required
              data-autofocus
              disabled={busy}
            />
          </Field>
          <Field
            label="Adresse"
            htmlFor="client-address"
            info={
              <InfoTip label="Adresse">Erscheint auf dem PDF-Rapport.</InfoTip>
            }
          >
            <Textarea
              id="client-address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder={'Bahnhofstrasse 1\n8001 Zürich'}
              disabled={busy}
            />
          </Field>
        </div>
      </DialogBody>
      <DialogFooter>
        {client && (
          <div className="flex flex-col gap-2 sm:mr-auto sm:flex-row sm:items-center">
            <Button
              variant="ghost"
              pending={archiving}
              disabled={deleting}
              className="max-sm:w-full"
              onClick={archive}
            >
              {client.archivedAt ? 'Wiederherstellen' : 'Archivieren'}
            </Button>
            {client.projectCount === 0 && (
              <Button
                variant="danger-ghost"
                disabled={archiving}
                className="max-sm:w-full"
                onClick={() => setConfirmingDelete(true)}
              >
                Löschen
              </Button>
            )}
          </div>
        )}
        <Button disabled={busy} onClick={onDone}>
          Abbrechen
        </Button>
        <Button
          type="submit"
          variant="primary"
          sound=""
          pending={savingForm}
          disabled={!name.trim() || archiving || deleting}
        >
          {client ? 'Kunde speichern' : 'Kunde anlegen'}
        </Button>
      </DialogFooter>
    </form>
  )
}
