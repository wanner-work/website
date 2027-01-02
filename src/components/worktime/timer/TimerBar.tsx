import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import ClockFigure from '@/components/admin/figure/ClockFigure'
import Button from '@/components/admin/ui/Button'
import AlertDialog from '@/components/admin/ui/dialog/AlertDialog'
import AlertDialogAction from '@/components/admin/ui/dialog/AlertDialogAction'
import AlertDialogCancel from '@/components/admin/ui/dialog/AlertDialogCancel'
import AlertDialogContent from '@/components/admin/ui/dialog/AlertDialogContent'
import AlertDialogDescription from '@/components/admin/ui/dialog/AlertDialogDescription'
import AlertDialogFooter from '@/components/admin/ui/dialog/AlertDialogFooter'
import AlertDialogHeader from '@/components/admin/ui/dialog/AlertDialogHeader'
import AlertDialogTitle from '@/components/admin/ui/dialog/AlertDialogTitle'
import Empty from '@/components/admin/ui/Empty'
import Input from '@/components/admin/ui/Input'
import Select from '@/components/admin/ui/select/Select'
import Skeleton from '@/components/admin/ui/Skeleton'
import ProjectDot from '@/components/clients/ProjectDot'
import EntryDialog from '@/components/worktime/entries/EntryDialog'
import useApps from '@/hooks/admin/useApps'
import useLastProject from '@/hooks/worktime/useLastProject'
import useTimer from '@/hooks/worktime/useTimer'
import type SelectOptionGroup from '@/interfaces/admin/SelectOptionGroup'
import projectsQuery from '@/methods/clients/queries/projectsQuery'

// The primary action of the dashboard: start or run the timer, log time
// manually or discard a running one. The joined row sits directly on the
// page background, no panel around it.
export default function TimerBar() {
  const navigate = useNavigate()
  const { apps } = useApps()
  const { running, loading, elapsed, start, stop, update, discard } = useTimer()
  const projects = useQuery(projectsQuery())
  const [lastProject, rememberProject] = useLastProject()
  const [description, setDescription] = useState('')
  const [manual, setManual] = useState(false)
  const [discarding, setDiscarding] = useState(false)
  const projectId =
    projects.data?.find((project) => project.id === lastProject)?.id ??
    projects.data?.[0]?.id ??
    ''
  const groups = Map.groupBy(
    projects.data ?? [],
    (project) => project.client.name
  )
  const items: SelectOptionGroup[] = [...groups].map(([client, list]) => ({
    label: client,
    items: list.map((project) => ({ value: project.id, label: project.name }))
  }))

  if (loading || projects.isPending) {
    // The real frame with its cells and the secondary button's border; inside
    // them only text-sized bars breathe, so the line colour behind the cells
    // never shows through. The primary button stays one block.
    return (
      <div className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-px border border-line bg-line md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
          <span className="flex h-11 items-center bg-background px-4">
            <Skeleton className="h-4 w-40" />
          </span>
          <span className="flex h-11 items-center bg-background px-4">
            <Skeleton className="h-4 w-24" />
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 md:flex md:gap-0">
          <Skeleton className="h-11 md:h-auto md:w-40" />
          <span className="flex h-11 items-center justify-center border border-line md:h-auto md:w-40">
            <Skeleton className="h-4 w-24" />
          </span>
        </div>
      </div>
    )
  }

  if (projects.data?.length === 0 && !running) {
    return (
      <Empty title="Noch keine Projekte erfasst.">
        {apps.some((app) => app.id === 'clients') && (
          <Button onClick={() => void navigate({ to: '/admin/clients' })}>
            Projekt anlegen
          </Button>
        )}
      </Empty>
    )
  }

  return (
    <>
      {running ? (
        // The same joined row as the start form: the description stays
        // editable, the project and the clock take the place of the select,
        // and both buttons sit flush after the frame.
        <div className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
          <div className="grid min-w-0 flex-1 grid-cols-1 gap-px border border-line bg-line md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
            <Input
              key={running.id}
              name="description"
              defaultValue={running.description}
              placeholder="Woran arbeitest du?"
              aria-label="Beschreibung"
              size="lg"
              bare
              onBlur={(event) => {
                const next = event.target.value

                if (next !== running.description) {
                  update.mutate({ description: next })
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.currentTarget.blur()
                }
              }}
            />
            {/* In place of the project select: the project on the left, the
                clock where the select has its chevron. */}
            <span className="flex h-11 min-w-0 items-center justify-between gap-2 bg-background px-4 text-sm">
              <span className="flex min-w-0 items-center gap-2.5">
                <ProjectDot color={running.project.color} />
                <span className="min-w-0 truncate">{running.project.name}</span>
              </span>
              <ClockFigure seconds={elapsed} />
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 md:flex md:gap-0">
            <Button
              variant="primary"
              size="lg"
              className="justify-center md:h-auto md:w-40"
              pending={stop.isPending}
              onClick={() => stop.mutate(undefined)}
            >
              Timer stoppen
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="justify-center md:h-auto md:w-40"
              onClick={() => setDiscarding(true)}
            >
              Verwerfen
            </Button>
          </div>
        </div>
      ) : (
        <form
          className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0"
          onSubmit={(event) => {
            event.preventDefault()

            if (!projectId) {
              return
            }

            const text = description.trim()

            start.mutate({
              projectId,
              description: text ? text : undefined
            })
            setDescription('')
          }}
        >
          <div className="grid min-w-0 flex-1 grid-cols-1 gap-px border border-line bg-line md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
            <Input
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Woran arbeitest du?"
              aria-label="Beschreibung"
              size="lg"
              bare
            />
            <Select
              variant="quiet"
              size="lg"
              value={projectId}
              onValueChange={rememberProject}
              items={items}
              placeholder="Projekt wählen"
              aria-label="Projekt"
              className="w-full"
            />
          </div>
          {/* Both buttons sit flush after the frame at its full height; the
              filled one has no frame of its own. */}
          <div className="grid grid-cols-1 gap-2 md:flex md:gap-0">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="justify-center md:h-auto md:w-40"
              disabled={!projectId}
              pending={start.isPending}
            >
              Timer starten
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="justify-center md:h-auto md:w-40"
              onClick={() => setManual(true)}
            >
              Zeit nachtragen
            </Button>
          </div>
        </form>
      )}
      <EntryDialog open={manual} onClose={() => setManual(false)} />
      <AlertDialog
        open={discarding}
        onOpenChange={setDiscarding}
        dismissible={!discard.isPending}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Timer verwerfen?</AlertDialogTitle>
            <AlertDialogDescription>
              Die laufende Zeit geht verloren.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={discard.isPending}>
              Abbrechen
            </AlertDialogCancel>
            <AlertDialogAction
              variant="danger"
              disabled={discard.isPending}
              onClick={() => {
                setDiscarding(false)
                discard.mutate(undefined)
              }}
            >
              Verwerfen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
