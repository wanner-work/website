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
import EntryDialog from '@/components/worktime/entries/EntryDialog'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import useLastProject from '@/hooks/worktime/useLastProject'
import useTimer from '@/hooks/worktime/useTimer'
import type SelectOptionGroup from '@/interfaces/admin/SelectOptionGroup'
import projectsQuery from '@/methods/worktime/queries/projectsQuery'

// The primary action of the dashboard: start or run the timer, log time
// manually or discard a running one. The joined row sits directly on the
// page background, no panel around it.
export default function TimerBar() {
  const navigate = useNavigate()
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
    return (
      <div className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-px border border-line bg-line md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
          <Skeleton className="h-11" />
          <Skeleton className="h-11" />
        </div>
        <div className="grid grid-cols-2 gap-2 md:flex md:gap-0">
          <Skeleton className="h-11 md:h-auto md:w-40" />
          <Skeleton className="h-11 md:h-auto md:w-40" />
        </div>
      </div>
    )
  }

  if (projects.data?.length === 0 && !running) {
    return (
      <Empty title="Noch keine Projekte erfasst.">
        <Button
          variant="secondary"
          onClick={() => void navigate({ to: '/admin/worktime/projects' })}
        >
          Projekt anlegen
        </Button>
      </Empty>
    )
  }

  return (
    <>
      {running ? (
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 md:flex md:items-center md:gap-6">
          <span className="col-start-1 row-start-1 flex items-center md:order-1">
            <ProjectDot color={running.project.color} size="md" />
          </span>
          <span className="col-start-2 row-start-1 min-w-0 md:order-3 md:max-w-56">
            <span className="block truncate text-sm font-medium">
              {running.project.name}
            </span>
            <span className="block truncate text-xs text-muted">
              {running.client.name}
            </span>
          </span>
          <ClockFigure
            seconds={elapsed}
            size="figure"
            className="col-start-3 row-start-1 md:order-4"
          />
          <Input
            key={running.id}
            name="description"
            defaultValue={running.description}
            placeholder="Woran arbeitest du?"
            aria-label="Beschreibung"
            size="lg"
            className="col-span-3 row-start-2 md:order-2 md:flex-1"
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
          <div className="col-span-3 row-start-3 grid grid-cols-2 gap-2 md:order-5 md:flex">
            <Button
              variant="primary"
              size="lg"
              className="justify-center"
              pending={stop.isPending}
              onClick={() => stop.mutate(undefined)}
            >
              Timer stoppen
            </Button>
            <Button
              variant="danger-ghost"
              size="lg"
              className="justify-center"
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
          <div className="grid grid-cols-2 gap-2 md:flex md:gap-0">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="justify-center md:h-auto"
              disabled={!projectId}
              pending={start.isPending}
            >
              Timer starten
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="justify-center md:h-auto"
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
