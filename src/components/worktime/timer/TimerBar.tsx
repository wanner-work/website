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
// The actions below the bar are plain text, flush with its left edge.
const action =
  'inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 text-xs text-muted transition-colors duration-200 hover:text-foreground [&_svg]:size-3.5'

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
      <div className="flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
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
    <div className="flex flex-col gap-3">
      {running ? (
        <div className="grid gap-px border border-line bg-line sm:grid-cols-[minmax(0,1fr)_minmax(0,auto)_auto]">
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
            className="h-11 min-w-0 bg-background px-4 text-sm outline-none placeholder:text-faint hover:bg-surface focus:bg-surface"
          />
          <div className="flex h-11 min-w-0 items-center justify-between gap-4 bg-background pr-4 pl-1 sm:max-w-md">
            <ProjectPill
              name={running.project.name}
              color={running.project.color}
              client={running.client.name}
            />
            <span className="flex shrink-0 items-baseline gap-3">
              <span className="text-xs text-muted">
                seit {formatDate(running.startedAt, 'HH:mm')}
              </span>
              <span className="font-mono text-base tabular-nums">
                {formatClock(elapsed)}
              </span>
            </span>
          </div>
          <Button
            variant="primary"
            size="lg"
            sound=""
            className="justify-center"
            disabled={stop.isPending}
            onClick={() => stop.mutate(undefined)}
          >
            <Square fill="currentColor" /> Stopp
          </Button>
        </div>
      ) : (
        <form
          className="grid gap-px border border-line bg-line sm:grid-cols-[minmax(0,1fr)_minmax(0,16rem)_auto]"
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
          <input
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Woran arbeitest du?"
            aria-label="Beschreibung"
            data-ruido="type"
            className="h-11 min-w-0 bg-background px-4 text-sm outline-none placeholder:text-faint hover:bg-surface focus:bg-surface"
          />
          <ProjectSelect
            value={projectId}
            onChange={rememberProject}
            size="lg"
            bare
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            sound=""
            className="justify-center"
            disabled={!projectId || start.isPending}
          >
            <Play fill="currentColor" /> Start
          </Button>
        </form>
      )}
      <div className="flex flex-wrap items-center gap-6">
        <button
          type="button"
          data-ruido=""
          className={action}
          onClick={() => setManual(true)}
        >
          <Plus /> Nachtragen
        </button>
        <Link to="/admin/worktime/reports" data-ruido="tap" className={action}>
          <FileText /> Rapport
        </Link>
        {running && (
          <button
            type="button"
            data-ruido=""
            className={action}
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
            <Trash2 /> Verwerfen
          </button>
        )}
      </div>
      <EntryDialog open={manual} onClose={() => setManual(false)} />
    </div>
  )
}
