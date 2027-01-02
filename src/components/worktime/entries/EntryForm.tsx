import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import authClient from '@/api/authClient'
import DurationFigure from '@/components/admin/figure/DurationFigure'
import Button from '@/components/admin/ui/Button'
import DialogBody from '@/components/admin/ui/dialog/DialogBody'
import DialogDescription from '@/components/admin/ui/dialog/DialogDescription'
import DialogFooter from '@/components/admin/ui/dialog/DialogFooter'
import DialogHeader from '@/components/admin/ui/dialog/DialogHeader'
import DialogTitle from '@/components/admin/ui/dialog/DialogTitle'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import Select from '@/components/admin/ui/select/Select'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import ManageLink from '@/components/clients/ManageLink'
import ProjectSelect from '@/components/clients/ProjectSelect'
import ROUNDING from '@/constants/worktime/ROUNDING'
import useEntryMutations from '@/hooks/worktime/useEntryMutations'
import useLastProject from '@/hooks/worktime/useLastProject'
import useNow from '@/hooks/worktime/useNow'
import useUsers from '@/hooks/worktime/useUsers'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import formatDate from '@/methods/worktime/format/formatDate'
import overlapsQuery from '@/methods/worktime/queries/overlapsQuery'
import settingsQuery from '@/methods/worktime/queries/settingsQuery'
import toZonedDate from '@/methods/worktime/time/toZonedDate'
import type EntryItem from '@/types/worktime/EntryItem'

interface Props {
  entry?: EntryItem
  onDone: () => void
  onBusyChange?: (busy: boolean) => void
}

export default function EntryForm({ entry, onDone, onBusyChange }: Props) {
  const [lastProject, rememberProject] = useLastProject()
  const projects = useQuery(
    projectsQuery({ includeArchived: entry ? true : undefined })
  )
  const settings = useQuery(settingsQuery())
  const now = useNow(false)
  const session = authClient.useSession()
  const { users, several } = useUsers()
  const [project, setProject] = useState(entry?.project.id ?? lastProject)
  const [person, setPerson] = useState(entry?.user.id ?? '')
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
  const [confirming, setConfirming] = useState(false)
  const { create, update, remove } = useEntryMutations()
  const saving = create.isPending || update.isPending
  const pending = saving || remove.isPending

  useEffect(() => {
    onBusyChange?.(pending)
  }, [pending, onBusyChange])

  const selectedProject = projects.data?.some((item) => item.id === project)
    ? project
    : (projects.data?.[0]?.id ?? '')
  const selectedPerson = person || session.data?.user.id || ''
  const startedAt = toZonedDate(day, startTime)
  let endedAt = toZonedDate(day, endTime)

  if (
    !Number.isNaN(startedAt.getTime()) &&
    !Number.isNaN(endedAt.getTime()) &&
    endedAt <= startedAt
  ) {
    endedAt = new Date(endedAt.getTime() + 24 * 3600_000)
  }

  const valid =
    Boolean(selectedProject && day && startTime && endTime) &&
    !Number.isNaN(startedAt.getTime()) &&
    !Number.isNaN(endedAt.getTime())
  const seconds = valid ? (endedAt.getTime() - startedAt.getTime()) / 1000 : 0
  const nextDay =
    valid && formatDate(endedAt.getTime() - 1, 'yyyy-MM-dd') !== day
  const fallback = new Date(now)
  const overlaps = useQuery({
    ...overlapsQuery({
      startedAt: valid ? startedAt : fallback,
      endedAt: valid ? endedAt : fallback,
      excludeId: entry?.id,
      userId: selectedPerson || undefined
    }),
    enabled: valid
  })
  const userItems = users.map((user) => ({
    value: user.id,
    label: user.id === session.data?.user.id ? `${user.name} (du)` : user.name
  }))
  const rounding = settings.data?.roundingMinutes
    ? `Wird beim Speichern ${ROUNDING.modes[settings.data.roundingMode].toLowerCase()} auf ${settings.data.roundingMinutes} Minuten gerundet.`
    : undefined

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(event) => {
        event.preventDefault()

        if (!valid || pending) {
          return
        }

        rememberProject(selectedProject)

        const values = {
          projectId: selectedProject,
          userId: selectedPerson || undefined,
          description,
          startedAt,
          endedAt
        }

        if (entry) {
          update.mutate({ id: entry.id, ...values }, { onSuccess: onDone })
        } else {
          create.mutate(values, { onSuccess: onDone })
        }
      }}
    >
      <DialogHeader>
        <DialogTitle>
          {confirming
            ? 'Eintrag löschen?'
            : entry
              ? 'Eintrag bearbeiten'
              : 'Zeit nachtragen'}
        </DialogTitle>
      </DialogHeader>
      {confirming && entry ? (
        <>
          <DialogBody>
            <DialogDescription>
              Der Eintrag «{entry.project.name}» vom{' '}
              {formatDate(entry.startedAt, 'd. MMMM yyyy')} wird endgültig
              gelöscht.
            </DialogDescription>
          </DialogBody>
          <DialogFooter>
            <Button
              variant="secondary"
              disabled={remove.isPending}
              onClick={() => setConfirming(false)}
            >
              Abbrechen
            </Button>
            <Button
              variant="danger"
              pending={remove.isPending}
              onClick={() => {
                remove.mutate({ id: entry.id }, { onSuccess: onDone })
              }}
            >
              {remove.isPending ? 'Wird gelöscht …' : 'Eintrag löschen'}
            </Button>
          </DialogFooter>
        </>
      ) : (
        <>
          <DialogBody>
            <div className="flex flex-col gap-4">
              <Field
                label="Projekt"
                htmlFor="entry-project"
                action={<ManageLink>Projekte verwalten</ManageLink>}
              >
                <ProjectSelect
                  id="entry-project"
                  value={selectedProject}
                  onChange={setProject}
                  includeArchived={Boolean(entry)}
                  size="lg"
                />
              </Field>
              {several && (
                <Field label="Person">
                  <Select
                    value={selectedPerson}
                    onValueChange={setPerson}
                    items={[
                      { value: '', label: 'Person wählen' },
                      ...userItems
                    ]}
                    placeholder="Person wählen"
                    size="lg"
                    aria-label="Person"
                  />
                </Field>
              )}
              <Field label="Beschreibung">
                <Input
                  size="lg"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Was hast du gemacht?"
                  data-autofocus
                />
              </Field>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
                <Field label="Datum" className="col-span-2 sm:col-span-1">
                  <Input
                    size="lg"
                    type="date"
                    value={day}
                    required
                    onChange={(event) => setDay(event.target.value)}
                  />
                </Field>
                <Field label="Von">
                  <Input
                    size="lg"
                    type="time"
                    value={startTime}
                    required
                    onChange={(event) => setStartTime(event.target.value)}
                  />
                </Field>
                <Field label={nextDay ? 'Bis (+1 Tag)' : 'Bis'}>
                  <Input
                    size="lg"
                    type="time"
                    value={endTime}
                    required
                    onChange={(event) => setEndTime(event.target.value)}
                  />
                </Field>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-0.5 text-sm text-muted">
                  Dauer
                  {rounding && <InfoTip label="Rundung">{rounding}</InfoTip>}
                </span>
                {valid ? (
                  <DurationFigure seconds={seconds} size="lead" />
                ) : (
                  <span className="text-lead text-faint">–</span>
                )}
              </div>

              {overlaps.data && overlaps.data.length > 0 && (
                <div className="flex gap-2.5 text-sm">
                  <AlertTriangle
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-warning"
                  />
                  <div className="flex min-w-0 flex-col gap-1">
                    <p>Überschneidet sich mit:</p>
                    <ul className="flex flex-col gap-1 text-xs text-muted">
                      {overlaps.data.map((other) => (
                        <li
                          key={other.id}
                          className="flex min-w-0 flex-wrap items-baseline gap-x-2"
                        >
                          <span className="text-foreground">
                            {other.project.name}
                          </span>
                          <span className="tabular-nums">
                            {formatDate(other.startedAt, 'd. MMM')}{' '}
                            {formatDate(other.startedAt, 'HH:mm')}–
                            {other.endedAt
                              ? formatDate(other.endedAt, 'HH:mm')
                              : 'läuft'}
                          </span>
                          {other.description && (
                            <span className="truncate">
                              {other.description}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </DialogBody>
          <DialogFooter>
            {entry && (
              <Button
                variant="danger-ghost"
                className="sm:mr-auto"
                disabled={pending}
                onClick={() => setConfirming(true)}
              >
                <Trash2 /> Eintrag löschen
              </Button>
            )}
            <Button
              type="submit"
              variant="primary"
              pending={saving}
              disabled={!valid}
            >
              {saving
                ? 'Wird gespeichert …'
                : entry
                  ? 'Eintrag speichern'
                  : 'Zeit nachtragen'}
            </Button>
          </DialogFooter>
        </>
      )}
    </form>
  )
}
