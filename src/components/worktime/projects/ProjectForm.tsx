import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import Button from '@/components/admin/ui/Button'
import DialogBody from '@/components/admin/ui/dialog/DialogBody'
import DialogFooter from '@/components/admin/ui/dialog/DialogFooter'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import Select from '@/components/admin/ui/select/Select'
import useCatalogMutations from '@/hooks/worktime/useCatalogMutations'
import clientsQuery from '@/methods/worktime/queries/clientsQuery'
import type ProjectColor from '@/types/worktime/ProjectColor'
import type ProjectItem from '@/types/worktime/ProjectItem'
import ColorPicker from './ColorPicker'

interface Props {
  project?: ProjectItem
  clientId?: string
  onDone: () => void
  onSavingChange?: (saving: boolean) => void
}

export default function ProjectForm({
  project,
  clientId,
  onDone,
  onSavingChange
}: Props) {
  const clients = useQuery(clientsQuery({ includeArchived: true }))
  const { createProject, updateProject, removeProject } = useCatalogMutations()
  const [name, setName] = useState(project?.name ?? '')
  const [client, setClient] = useState(project?.client.id ?? clientId ?? '')
  const [color, setColor] = useState<ProjectColor>(project?.color ?? 'mint')
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  // Archived clients disappear from pickers; only the client the project
  // already belongs to stays visible in edit mode.
  const options = (clients.data ?? []).filter(
    (item) => !item.archivedAt || item.id === project?.client.id
  )
  const selectedClient = client || options[0]?.id || ''
  const savingForm =
    createProject.isPending ||
    (updateProject.isPending && updateProject.variables?.archived === undefined)
  const archiving =
    updateProject.isPending && updateProject.variables?.archived !== undefined
  const deleting = removeProject.isPending
  const busy = savingForm || archiving || deleting

  useEffect(() => {
    onSavingChange?.(busy)
  }, [busy, onSavingChange])

  const save = () => {
    const values = { name, color, clientId: selectedClient }

    const request = project
      ? updateProject.mutateAsync({ id: project.id, ...values })
      : createProject.mutateAsync(values)

    void request.then(onDone, () => undefined)
  }

  const archive = () => {
    if (!project) {
      return
    }

    void updateProject
      .mutateAsync({ id: project.id, archived: !project.archivedAt })
      .then(onDone, () => undefined)
  }

  const remove = () => {
    if (!project) {
      return
    }

    void removeProject
      .mutateAsync({ id: project.id })
      .then(onDone, () => undefined)
  }

  if (confirmingDelete && project) {
    return (
      <form
        className="flex min-h-0 flex-1 flex-col"
        onSubmit={(event) => {
          event.preventDefault()
          remove()
        }}
      >
        <DialogBody>
          <p className="text-sm">«{project.name}» endgültig löschen?</p>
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
          <Field label="Kunde" htmlFor="project-client">
            <Select
              id="project-client"
              value={selectedClient}
              onValueChange={setClient}
              items={options.map((item) => ({
                value: item.id,
                label: item.archivedAt ? `${item.name} (archiviert)` : item.name
              }))}
              disabled={!options.length}
            />
          </Field>
          <Field label="Name">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Website Relaunch"
              required
              data-autofocus
              disabled={busy}
            />
          </Field>
          <Field label="Farbe" htmlFor="project-color">
            <ColorPicker value={color} onChange={setColor} />
          </Field>
        </div>
      </DialogBody>
      <DialogFooter>
        {project && (
          <div className="flex flex-col gap-2 sm:mr-auto sm:flex-row sm:items-center">
            <Button
              variant="ghost"
              pending={archiving}
              disabled={deleting}
              className="max-sm:w-full"
              onClick={archive}
            >
              {project.archivedAt ? 'Wiederherstellen' : 'Archivieren'}
            </Button>
            {project.entryCount === 0 && (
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
          disabled={!name.trim() || !selectedClient || archiving || deleting}
        >
          {project ? 'Projekt speichern' : 'Projekt anlegen'}
        </Button>
      </DialogFooter>
    </form>
  )
}
