import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { FileText, Play, Plus, Square, Trash2 } from 'lucide-react'
import { useState } from 'react'
import orpc from '@/api/orpc'
import Button from '@/components/admin/ui/Button'
import ArrowRightIcon from '@/components/icons/ArrowRightIcon'
import EntryDialog from '@/components/worktime/entries/EntryDialog'
import ProjectSelect from '@/components/worktime/projects/ProjectSelect'
import ProjectPill from '@/components/worktime/ui/ProjectPill'
import useLastProject from '@/hooks/worktime/useLastProject'
import useTimer from '@/hooks/worktime/useTimer'
import formatClock from '@/methods/worktime/format/formatClock'
import formatDate from '@/methods/worktime/format/formatDate'

// The action row of the dashboard (the reference's Buy / Sell / Deposit):
// start or stop the timer, log time manually, open the report.
export default function TimerBar() {
  const { running, elapsed, start, stop, update, discard } = useTimer()
  const projects = useQuery(
    orpc.worktime.projects.list.queryOptions({ input: {} })
  )
  const [lastProject, rememberProject] = useLastProject()
  const [description, setDescription] = useState('')
  const [manual, setManual] = useState(false)
  const projectId =
    projects.data?.find((project) => project.id === lastProject)?.id ??
    projects.data?.[0]?.id ??
    ''

  if (projects.isSuccess && projects.data.length === 0 && !running) {
    return (
      <div className="flex flex-col gap-4 border border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-meta text-faint">Erste Schritte</p>
          <p className="mt-1 text-body">
            Lege zuerst einen Kunden und ein Projekt an.
          </p>
        </div>
        <Link
          to="/admin/worktime/projects"
          data-ruido="tap"
          className="group/next inline-flex shrink-0 items-center gap-2 self-start border border-line px-3.5 py-2 text-sm transition-colors duration-200 hover:border-foreground sm:self-auto"
        >
          Projekt anlegen
          <span className="size-3 transition-transform duration-300 ease-glide group-hover/next:translate-x-0.5">
            <ArrowRightIcon className="size-full" />
          </span>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {running ? (
        <>
          <Button
            variant="primary"
            size="lg"
            sound=""
            disabled={stop.isPending}
            onClick={() => stop.mutate(undefined)}
          >
            <Square fill="currentColor" /> Stopp
          </Button>
          <div className="flex h-11 min-w-0 items-center gap-3 border border-line bg-surface pr-4 pl-1">
            <ProjectPill
              name={running.project.name}
              color={running.project.color}
              client={running.client.name}
            />
            <input
              key={running.id}
              defaultValue={running.description}
              placeholder="Woran arbeitest du?"
              aria-label="Beschreibung"
              data-ruido="type"
              onBlur={(event) => {
                if (event.target.value !== running.description) {
                  update.mutate({ description: event.target.value })
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.currentTarget.blur()
                }
              }}
              className="w-56 min-w-0 bg-transparent text-sm outline-none placeholder:text-faint"
            />
            <span className="text-xs text-muted">
              seit {formatDate(running.startedAt, 'HH:mm')}
            </span>
            <span className="font-mono text-base tabular-nums">
              {formatClock(elapsed)}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Timer verwerfen"
            title="Timer verwerfen"
            onClick={() => {
              if (
                window.confirm(
                  'Laufenden Timer verwerfen? Die Zeit geht verloren.'
                )
              ) {
                discard.mutate(undefined)
              }
            }}
          >
            <Trash2 />
          </Button>
        </>
      ) : (
        <form
          className="flex flex-wrap items-center gap-3"
          onSubmit={(event) => {
            event.preventDefault()

            const text = new FormData(event.currentTarget).get('description')

            if (projectId) {
              start.mutate({
                projectId,
                description: typeof text === 'string' ? text : description
              })
              setDescription('')
            }
          }}
        >
          <Button
            type="submit"
            variant="primary"
            size="lg"
            sound=""
            disabled={!projectId || start.isPending}
          >
            <Play fill="currentColor" /> Start
          </Button>
          <ProjectSelect
            value={projectId}
            onChange={rememberProject}
            size="lg"
            className="w-56"
          />
          <input
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Woran arbeitest du?"
            aria-label="Beschreibung"
            data-ruido="type"
            className="h-11 w-64 min-w-0 border border-line bg-transparent px-4 text-sm outline-none placeholder:text-faint hover:border-faint focus:border-foreground"
          />
        </form>
      )}
      <Button size="lg" onClick={() => setManual(true)}>
        <Plus /> Nachtragen
      </Button>
      <Link
        to="/admin/worktime/reports"
        data-ruido="tap"
        className="inline-flex h-11 shrink-0 items-center gap-2 border border-line px-5 text-sm transition-colors duration-200 hover:border-foreground [&_svg]:size-3.5"
      >
        <FileText /> Rapport
      </Link>
      <EntryDialog open={manual} onClose={() => setManual(false)} />
    </div>
  )
}
