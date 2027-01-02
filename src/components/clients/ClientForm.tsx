import { useEffect, useState } from 'react'
import Button from '@/components/admin/ui/Button'
import DialogBody from '@/components/admin/ui/dialog/DialogBody'
import DialogFooter from '@/components/admin/ui/dialog/DialogFooter'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import Select from '@/components/admin/ui/select/Select'
import COUNTRIES from '@/constants/clients/COUNTRIES'
import useCatalogMutations from '@/hooks/clients/useCatalogMutations'
import type ClientItem from '@/types/clients/ClientItem'

interface Props {
  client?: ClientItem
  onDone: () => void
  onSavingChange?: (saving: boolean) => void
}

export default function ClientForm({ client, onDone, onSavingChange }: Props) {
  const { createClient, updateClient, removeClient } = useCatalogMutations()
  const [values, setValues] = useState({
    name: client?.name ?? '',
    street: client?.street ?? '',
    houseNumber: client?.houseNumber ?? '',
    postalCode: client?.postalCode ?? '',
    city: client?.city ?? '',
    country: client?.country ?? 'CH'
  })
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

  const field = (name: keyof typeof values, maxLength: number) => ({
    id: `client-${name}`,
    value: values[name],
    maxLength,
    disabled: busy,
    onChange: (event: { target: { value: string } }) =>
      setValues((current) => ({ ...current, [name]: event.target.value }))
  })
  const countries = Object.entries(COUNTRIES).map(([value, label]) => ({
    value,
    label
  }))

  // An agent can store any country; keep it selectable.
  if (!(values.country in COUNTRIES)) {
    countries.push({ value: values.country, label: values.country })
  }

  const save = () => {
    const request = client
      ? updateClient.mutateAsync({ id: client.id, ...values })
      : createClient.mutateAsync(values)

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
        <div className="grid grid-cols-4 gap-4">
          <Field label="Name" htmlFor="client-name" className="col-span-4">
            <Input
              {...field('name', 70)}
              placeholder="Muster AG"
              required
              data-autofocus
            />
          </Field>
          <Field label="Strasse" htmlFor="client-street" className="col-span-3">
            <Input {...field('street', 70)} />
          </Field>
          <Field label="Nr." htmlFor="client-houseNumber">
            <Input {...field('houseNumber', 16)} />
          </Field>
          <Field label="PLZ" htmlFor="client-postalCode">
            <Input {...field('postalCode', 16)} />
          </Field>
          <Field label="Ort" htmlFor="client-city" className="col-span-3">
            <Input {...field('city', 35)} />
          </Field>
          <Field label="Land" htmlFor="client-country" className="col-span-4">
            <Select
              id="client-country"
              aria-label="Land"
              value={values.country}
              items={countries}
              disabled={busy}
              onValueChange={(country) =>
                setValues((current) => ({ ...current, country }))
              }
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
            {client.removable && (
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
          disabled={!values.name.trim() || archiving || deleting}
        >
          {client ? 'Kunde speichern' : 'Kunde anlegen'}
        </Button>
      </DialogFooter>
    </form>
  )
}
