import { play } from '@anaarsonist/ruido'
import { useMutation, useQuery } from '@tanstack/react-query'
import { AlertTriangle, Trash2 } from 'lucide-react'
import { useState } from 'react'
import authClient from '@/api/authClient'
import orpc from '@/api/orpc'
import Button from '@/components/admin/ui/Button'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import Select from '@/components/admin/ui/Select'
import ProjectSelect from '@/components/worktime/projects/ProjectSelect'
import ROUNDING from '@/constants/worktime/ROUNDING'
import useErrorToast from '@/hooks/admin/useErrorToast'
import useLastProject from '@/hooks/worktime/useLastProject'
import useNow from '@/hooks/worktime/useNow'
import useSaveFeedback from '@/hooks/worktime/useSaveFeedback'
import useUsers from '@/hooks/worktime/useUsers'
import formatDate from '@/methods/worktime/format/formatDate'
import formatDuration from '@/methods/worktime/format/formatDuration'
import toZonedDate from '@/methods/worktime/time/toZonedDate'
import type EntryItem from '@/types/worktime/EntryItem'

interface Props {
  entry?: EntryItem
  onDone: () => void
}

export default function EntryForm({ entry, onDone }: Props) {
  const [lastProject, rememberProject] = useLastProject()
  const projects = useQuery(
    orpc.worktime.projects.list.queryOptions({ input: {} })
  )
  const settings = useQuery(orpc.worktime.settings.get.queryOptions())
  const now = useNow(false)
  const session = authClient.useSession()
  const { users, several } = useUsers()
  const [projectId, setProjectId] = useState(entry?.project.id ?? lastProject)
  const [userId, setUserId] = useState(entry?.user.id ?? '')
  const [description, setDescription] = useState(entry?.description ?? '')
  const [day, setDay] = useState(
    formatDate(entry?.startedAt ?? now, 'yyyy-MM-dd')
  )
  const [startTime, setStartTime] = useState(
    entry
      ? formatDate(entry.startedAt, 'HH:mm')
      : formatDate(now - 3600_000, 'HH:00')
  )
  const [endTime, setEndTime] = useState(
    entry?.endedAt
      ? formatDate(entry.endedAt, 'HH:mm')
      : formatDate(now, 'HH:00')
  )
  const feedback = useSaveFeedback()
  const onError = useErrorToast()

  const selectedProject = projectId || projects.data?.[0]?.id || ''
  const selectedUser = userId || session.data?.user.id || ''
  const startedAt = toZonedDate(day, startTime)
  let endedAt = toZonedDate(day, endTime)

  if (endedAt <= startedAt) {
    endedAt = new Date(endedAt.getTime() + 24 * 3600_000)
  }

  const valid =
    Boolean(selectedProject && day && startTime && endTime) &&
    !Number.isNaN(startedAt.getTime()) &&
    !Number.isNaN(endedAt.getTime())
  const seconds = (endedAt.getTime() - startedAt.getTime()) / 1000
  const nextDay =
    valid && formatDate(endedAt.getTime() - 1, 'yyyy-MM-dd') !== day

  const overlaps = useQuery(
    orpc.worktime.entries.overlaps.queryOptions({
      input: {
        startedAt,
        endedAt,
        excludeId: entry?.id,
        userId: selectedUser || undefined
      },
      enabled: valid
    })
  )

  const create = useMutation(
    orpc.worktime.entries.create.mutationOptions({
      onSuccess: async (saved) => {
        await feedback(saved, 'Zeit nachgetragen')
        onDone()
      },
      onError
    })
  )
  const update = useMutation(
    orpc.worktime.entries.update.mutationOptions({
      onSuccess: async (saved) => {
        await feedback(saved, 'Eintrag gespeichert')
        onDone()
      },
      onError
    })
  )
  const remove = useMutation(
    orpc.worktime.entries.remove.mutationOptions({
      onSuccess: async () => {
        play('close')
        await feedback(null, '')
        onDone()
      },
      onError
    })
  )

  const rounding = settings.data?.roundingMinutes
    ? `Wird beim Speichern ${ROUNDING.modes[settings.data.roundingMode].toLowerCase()} auf ${settings.data.roundingMinutes} Minuten gerundet.`
    : undefined

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()

        if (!valid) {
          return
        }

        rememberProject(selectedProject)

        const values = {
          projectId: selectedProject,
          userId: selectedUser || undefined,
          description,
          startedAt,
          endedAt
        }

        if (entry) {
          update.mutate({ id: entry.id, ...values })
        } else {
          create.mutate(values)
        }
      }}
    >
      <Field label="Projekt">
        <ProjectSelect
          value={selectedProject}
          onChange={setProjectId}
          includeArchived={Boolean(entry)}
        />
      </Field>
      {several && (
        <Field label="Person">
          <Select
            value={selectedUser}
            onChange={(event) => setUserId(event.target.value)}
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
                {user.id === session.data?.user.id ? ' (du)' : ''}
              </option>
            ))}
          </Select>
        </Field>
      )}
      <Field label="Beschreibung">
        <Input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Was hast du gemacht?"
          data-autofocus
        />
      </Field>
      <div className="grid grid-cols-3 gap-3">
        <Field label="Datum">
          <Input
            type="date"
            value={day}
            required
            onChange={(event) => setDay(event.target.value)}
          />
        </Field>
        <Field label="Von">
          <Input
            type="time"
            value={startTime}
            required
            onChange={(event) => setStartTime(event.target.value)}
          />
        </Field>
        <Field label="Bis" hint={nextDay ? 'am Folgetag' : undefined}>
          <Input
            type="time"
            value={endTime}
            required
            onChange={(event) => setEndTime(event.target.value)}
          />
        </Field>
      </div>

      <div className="flex items-center justify-between border-y border-line py-3">
        <span className="text-xs text-muted">Dauer</span>
        <span className="text-lg leading-none font-medium tabular-nums">
          {valid ? formatDuration(seconds) : '–'}
          <span className="ml-1 text-xs text-muted">h</span>
        </span>
      </div>
      {rounding && <p className="-mt-2 text-xs text-faint">{rounding}</p>}

      {overlaps.data && overlaps.data.length > 0 && (
        <div className="flex gap-3 border border-warning/40 bg-warning/10 p-3 text-sm">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" />
          <div>
            <p>Überschneidet sich mit:</p>
            <ul className="mt-1 text-xs text-muted">
              {overlaps.data.map((other) => (
                <li key={other.id}>
                  {other.project.name} ·{' '}
                  {formatDate(other.startedAt, 'd.M. HH:mm')}–
                  {other.endedAt ? formatDate(other.endedAt, 'HH:mm') : 'läuft'}
                  {other.description && ` · ${other.description}`}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="mt-2 flex items-center justify-between gap-3">
        {entry ? (
          <Button
            variant="ghost"
            sound=""
            onClick={() => {
              if (window.confirm('Eintrag endgültig löschen?')) {
                remove.mutate({ id: entry.id })
              }
            }}
          >
            <Trash2 /> Löschen
          </Button>
        ) : (
          <span />
        )}
        <Button
          type="submit"
          variant="primary"
          sound=""
          disabled={!valid || create.isPending || update.isPending}
        >
          {entry ? 'Speichern' : 'Nachtragen'}
        </Button>
      </div>
    </form>
  )
}
