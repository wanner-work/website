import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { FileText, Play, Plus, Square, Trash2 } from 'lucide-react'
import { useState } from 'react'
import orpc from '@/api/orpc'
import EntryDialog from '@/components/entries/EntryDialog'
import ProjectSelect from '@/components/projects/ProjectSelect'
import Button from '@/components/ui/Button'
import ProjectPill from '@/components/ui/ProjectPill'
import useLastProject from '@/hooks/useLastProject'
import useTimer from '@/hooks/useTimer'
import formatClock from '@/methods/format/formatClock'
import formatDate from '@/methods/format/formatDate'

// The action row of the dashboard (the reference's Buy / Sell / Deposit):
// start or stop the timer, log time manually, open the report.
export default function TimerBar() {
  const { running, elapsed, start, stop, update, discard } = useTimer()
  const projects = useQuery(orpc.projects.list.queryOptions({ input: {} }))
  const [lastProject, rememberProject] = useLastProject()
  const [description, setDescription] = useState('')
  const [manual, setManual] = useState(false)
  const projectId =
    projects.data?.find((project) => project.id === lastProject)?.id ??
    projects.data?.[0]?.id ??
    ''

  if (projects.isSuccess && projects.data.length === 0 && !running) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-muted">
          Lege zuerst einen Kunden und ein Projekt an.
        </p>
        <Link to="/projects">
          <Button variant="primary" size="lg">
            <Plus /> Projekt anlegen
          </Button>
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
          <div className="flex min-w-0 items-center gap-3 rounded-full border border-line bg-raised py-1.5 pr-4 pl-1.5">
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
            className="w-56"
          />
          <input
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Woran arbeitest du?"
            aria-label="Beschreibung"
            data-ruido="type"
            className="h-10 w-64 min-w-0 rounded-full border border-line bg-raised px-4 text-sm outline-none placeholder:text-faint focus:border-accent/60"
          />
        </form>
      )}
      <Button size="lg" onClick={() => setManual(true)}>
        <Plus /> Nachtragen
      </Button>
      <Link to="/reports">
        <Button size="lg">
          <FileText /> Rapport
        </Button>
      </Link>
      <EntryDialog open={manual} onClose={() => setManual(false)} />
    </div>
  )
}
