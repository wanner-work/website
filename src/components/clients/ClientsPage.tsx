import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import Button from '@/components/admin/ui/Button'
import Dialog from '@/components/admin/ui/dialog/Dialog'
import DialogContent from '@/components/admin/ui/dialog/DialogContent'
import DialogHeader from '@/components/admin/ui/dialog/DialogHeader'
import DialogTitle from '@/components/admin/ui/dialog/DialogTitle'
import Empty from '@/components/admin/ui/Empty'
import Page from '@/components/admin/ui/Page'
import PageHeader from '@/components/admin/ui/PageHeader'
import Switch from '@/components/admin/ui/Switch'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import SITE from '@/constants/SITE'
import clientsQuery from '@/methods/clients/queries/clientsQuery'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import type CatalogEditing from '@/types/clients/CatalogEditing'
import ClientForm from './ClientForm'
import ClientSection from './ClientSection'
import ClientsSkeleton from './ClientsSkeleton'
import ProjectForm from './ProjectForm'

const route = getRouteApi('/admin/clients/')

export default function ClientsPage() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const archived = Boolean(search.archived)
  const [editing, setEditing] = useState<CatalogEditing>()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const clients = useQuery(clientsQuery({ includeArchived: archived }))
  const projects = useQuery(projectsQuery({ includeArchived: archived }))
  const byClient = Map.groupBy(
    projects.data ?? [],
    (project) => project.client.id
  )
  const pending = clients.isPending || projects.isPending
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

  useEffect(() => {
    // Clients is German; the rest of wanner.work is English.
    document.title = `Clients · ${SITE.name}`
    document.documentElement.lang = 'de-CH'

    return () => {
      document.documentElement.lang = 'en'
    }
  }, [])

  return (
    <Page>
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
        <ClientsSkeleton />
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
    </Page>
  )
}
