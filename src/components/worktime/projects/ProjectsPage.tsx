import { useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import orpc from '@/api/orpc'
import Button from '@/components/admin/ui/Button'
import Dialog from '@/components/admin/ui/Dialog'
import Empty from '@/components/admin/ui/Empty'
import FilterBar from '@/components/admin/ui/FilterBar'
import PageHeader from '@/components/admin/ui/PageHeader'
import Segmented from '@/components/admin/ui/Segmented'
import type CatalogEditing from '@/types/worktime/CatalogEditing'
import ClientForm from './ClientForm'
import ClientSection from './ClientSection'
import ProjectForm from './ProjectForm'

export default function ProjectsPage() {
  const [archived, setArchived] = useState(false)
  const [editing, setEditing] = useState<CatalogEditing>()
  const clients = useQuery(
    orpc.worktime.clients.list.queryOptions({
      input: { includeArchived: archived }
    })
  )
  const projects = useQuery(
    orpc.worktime.projects.list.queryOptions({
      input: { includeArchived: archived }
    })
  )
  const totals = useQuery(
    orpc.worktime.reports.summary.queryOptions({
      input: {
        from: new Date(2000, 0, 1),
        to: new Date(2100, 0, 1),
        bucket: 'month'
      },
      select: (summary) =>
        new Map(
          summary.projects.map((project) => [project.id, project.seconds])
        ),
      staleTime: 60_000
    })
  )
  const byClient = Map.groupBy(
    projects.data ?? [],
    (project) => project.client.id
  )
  const close = () => setEditing(undefined)

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Kunden & Projekte"
          description="Archivierte Kunden und Projekte verschwinden aus der Auswahl, bleiben aber in Auswertungen."
        >
          <Button onClick={() => setEditing({ kind: 'client' })}>
            <Plus /> Kunde
          </Button>
          <Button
            variant="primary"
            disabled={!clients.data?.length}
            onClick={() => setEditing({ kind: 'project' })}
          >
            <Plus /> Projekt
          </Button>
        </PageHeader>
        <FilterBar
          aside={
            clients.data &&
            projects.data && (
              <p className="font-mono text-meta text-faint">
                {clients.data.length}{' '}
                {clients.data.length === 1 ? 'Kunde' : 'Kunden'} ·{' '}
                {projects.data.length}{' '}
                {projects.data.length === 1 ? 'Projekt' : 'Projekte'}
              </p>
            )
          }
        >
          <Segmented
            bare
            label="Anzeige"
            value={archived ? 'all' : 'active'}
            onChange={(value) => setArchived(value === 'all')}
            options={[
              { value: 'active', label: 'Aktiv' },
              { value: 'all', label: 'Mit Archiv' }
            ]}
          />
        </FilterBar>
      </div>

      {clients.data?.length === 0 ? (
        <Empty title="Noch keine Kunden. Jedes Projekt gehört zu einem Kunden, auch interne Arbeit (z. B. «wanner.work»).">
          <Button
            variant="primary"
            onClick={() => setEditing({ kind: 'client' })}
          >
            <Plus /> Ersten Kunden anlegen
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
              onEditClient={() => setEditing({ kind: 'client', client })}
              onEditProject={(project) =>
                setEditing({ kind: 'project', project })
              }
              onCreateProject={() =>
                setEditing({ kind: 'project', clientId: client.id })
              }
            />
          ))}
        </div>
      )}

      <Dialog
        open={editing?.kind === 'client'}
        onClose={close}
        title={
          editing?.kind === 'client' && editing.client
            ? 'Kunde bearbeiten'
            : 'Neuer Kunde'
        }
      >
        {editing?.kind === 'client' && (
          <ClientForm client={editing.client} onDone={close} />
        )}
      </Dialog>
      <Dialog
        open={editing?.kind === 'project'}
        onClose={close}
        title={
          editing?.kind === 'project' && editing.project
            ? 'Projekt bearbeiten'
            : 'Neues Projekt'
        }
      >
        {editing?.kind === 'project' && (
          <ProjectForm
            project={editing.project}
            clientId={editing.clientId}
            onDone={close}
          />
        )}
      </Dialog>
    </div>
  )
}
