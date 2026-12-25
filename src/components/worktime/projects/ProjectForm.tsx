import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import orpc from '@/api/orpc'
import Button from '@/components/admin/ui/Button'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import Select from '@/components/admin/ui/Select'
import useCatalogMutations from '@/hooks/worktime/useCatalogMutations'
import type ProjectColor from '@/types/worktime/ProjectColor'
import type ProjectItem from '@/types/worktime/ProjectItem'
import ColorPicker from './ColorPicker'

interface Props {
  project?: ProjectItem
  clientId?: string
  onDone: () => void
}

export default function ProjectForm({ project, clientId, onDone }: Props) {
  const clients = useQuery(
    orpc.worktime.clients.list.queryOptions({
      input: { includeArchived: true }
    })
  )
  const { createProject, updateProject } = useCatalogMutations()
  const [name, setName] = useState(project?.name ?? '')
  const [client, setClient] = useState(project?.client.id ?? clientId ?? '')
  const [color, setColor] = useState<ProjectColor>(project?.color ?? 'mint')
  const selectedClient = client || clients.data?.[0]?.id || ''
  const pending = createProject.isPending || updateProject.isPending

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()

        const values = { name, color, clientId: selectedClient }
        const options = { onSuccess: onDone }

        if (project) {
          updateProject.mutate({ id: project.id, ...values }, options)
        } else {
          createProject.mutate(values, options)
        }
      }}
    >
      <Field label="Kunde">
        <Select
          value={selectedClient}
          onChange={(event) => setClient(event.target.value)}
          required
        >
          {clients.data?.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
              {item.archivedAt ? ' (archiviert)' : ''}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Name">
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Website Relaunch"
          required
          data-autofocus
        />
      </Field>
      <Field label="Farbe">
        <ColorPicker value={color} onChange={setColor} />
      </Field>
      <div className="mt-2 flex justify-end">
        <Button
          type="submit"
          variant="primary"
          sound=""
          disabled={!name.trim() || !selectedClient || pending}
        >
          {project ? 'Speichern' : 'Projekt anlegen'}
        </Button>
      </div>
    </form>
  )
}
