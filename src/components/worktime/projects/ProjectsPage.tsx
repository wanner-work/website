import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import Button from '@/components/admin/ui/Button'
import Dialog from '@/components/admin/ui/dialog/Dialog'
import DialogContent from '@/components/admin/ui/dialog/DialogContent'
import DialogHeader from '@/components/admin/ui/dialog/DialogHeader'
import DialogTitle from '@/components/admin/ui/dialog/DialogTitle'
import Empty from '@/components/admin/ui/Empty'
import PageHeader from '@/components/admin/ui/PageHeader'
import Switch from '@/components/admin/ui/Switch'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import clientsQuery from '@/methods/worktime/queries/clientsQuery'
import getProjectTotalsInput from '@/methods/worktime/queries/getProjectTotalsInput'
import projectsQuery from '@/methods/worktime/queries/projectsQuery'
import summaryQuery from '@/methods/worktime/queries/summaryQuery'
import type CatalogEditing from '@/types/worktime/CatalogEditing'
import ClientForm from './ClientForm'
import ClientSection from './ClientSection'
import ProjectForm from './ProjectForm'
import ProjectsSkeleton from './ProjectsSkeleton'

const route = getRouteApi('/admin/worktime/projects')

export default function ProjectsPage() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const archived = Boolean(search.archived)
  const [editing, setEditing] = useState<CatalogEditing>()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const clients = useQuery(clientsQuery({ includeArchived: archived }))
  const projects = useQuery(projectsQuery({ includeArchived: archived }))
  const totals = useQuery({
    ...summaryQuery(getProjectTotalsInput(), { staleTime: 60_000 }),
    select: (summary) =>
      new Map(summary.projects.map((project) => [project.id, project.seconds]))
  })
  const byClient = Map.groupBy(
    projects.data ?? [],
    (project) => project.client.id
  )
  const pending = clients.isPending || projects.isPending || totals.isPending
  const activeClients = clients.data?.filter((client) => !client.archivedAt)
  const edit = (target: CatalogEditing) => {
    setSaving(false)
    setEditing(target)
    setDialogOpen(true)
  }
  const close = () => setDialogOpen(false)
  const title =
    editing?.kind === 'client'
      ? editing.client
        ? 'Kunde bearbeiten'
        : 'Neuer Kunde'
      : editing?.kind === 'project'
        ? editing.project
          ? 'Projekt bearbeiten'
          : 'Neues Projekt'
        : ''

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Kunden & Projekte"
        info={
          <InfoTip label="Archiv">
            Archivierte Kunden und Projekte verschwinden aus der Auswahl,
            bleiben aber in Auswertungen.
          </InfoTip>
        }
      >
        <Switch
          label="Archivierte anzeigen"
          checked={archived}
          onChange={(next) =>
            void navigate({
              search: (current) => ({
                ...current,
                archived: next ? true : undefined
              })
            })
          }
          className="order-last md:order-first md:mr-2"
        />
        <Button onClick={() => edit({ kind: 'client' })}>
          <Plus /> Kunde anlegen
        </Button>
        <Button
          variant="primary"
          disabled={!activeClients?.length}
          onClick={() => edit({ kind: 'project' })}
        >
          <Plus /> Projekt anlegen
        </Button>
      </PageHeader>

      {pending ? (
        <ProjectsSkeleton />
      ) : clients.data?.length === 0 ? (
        <Empty title="Noch keine Kunden erfasst.">
          <Button onClick={() => edit({ kind: 'client' })}>
            <Plus /> Kunde anlegen
          </Button>
        </Empty>
      ) : (
        <div className="flex flex-col gap-10">
          {clients.data?.map((client) => (
            <ClientSection
              key={client.id}
              client={client}
              projects={byClient.get(client.id) ?? []}
              totals={totals.data}
              showArchived={archived}
              onEditClient={() => edit({ kind: 'client', client })}
              onEditProject={(project) => edit({ kind: 'project', project })}
              onCreateProject={() =>
                edit({ kind: 'project', clientId: client.id })
              }
            />
          ))}
        </div>
      )}

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        dismissible={!saving}
        onOpenChangeComplete={(next) => {
          if (!next) {
            setEditing(undefined)
            setSaving(false)
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          {editing?.kind === 'client' && (
            <ClientForm
              client={editing.client}
              onDone={close}
              onSavingChange={setSaving}
            />
          )}
          {editing?.kind === 'project' && (
            <ProjectForm
              project={editing.project}
              clientId={editing.clientId}
              onDone={close}
              onSavingChange={setSaving}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
