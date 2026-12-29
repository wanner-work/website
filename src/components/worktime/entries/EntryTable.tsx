import { AlertTriangle } from 'lucide-react'
import { useState } from 'react'
import DurationFigure from '@/components/admin/figure/DurationFigure'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import ListRow from '@/components/admin/ui/list/ListRow'
import Table from '@/components/admin/ui/table/Table'
import TableBody from '@/components/admin/ui/table/TableBody'
import TableCell from '@/components/admin/ui/table/TableCell'
import TableHead from '@/components/admin/ui/table/TableHead'
import TableHeader from '@/components/admin/ui/table/TableHeader'
import TableRow from '@/components/admin/ui/table/TableRow'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import useNow from '@/hooks/worktime/useNow'
import useUsers from '@/hooks/worktime/useUsers'
import cn from '@/methods/ui/cn'
import formatDate from '@/methods/worktime/format/formatDate'
import type EntryItem from '@/types/worktime/EntryItem'
import EntryDialog from './EntryDialog'

interface Props {
  entries: EntryItem[]
  showDate?: boolean
  // Hides the column labels visually, e.g. for the second day table.
  compact?: boolean
  overlapping?: Set<string>
  showClients?: boolean
  onEdit?: (entry: EntryItem) => void
  now?: number
  className?: string
}

// The entries of one day (or of the recent list) as a framed table from md
// up and a framed list on phones. A click opens the entry for editing; the
// running timer is edited in the timer bar, so its row is static.
export default function EntryTable({
  entries,
  showDate,
  compact,
  overlapping,
  showClients,
  onEdit,
  now,
  className
}: Props) {
  const [editing, setEditing] = useState<EntryItem>()
  const running = entries.some((entry) => !entry.endedAt)
  const live = useNow(running && now === undefined)
  const current = now ?? live
  const { several } = useUsers()
  const clients = new Set(entries.map((entry) => entry.client.id))
  const showClient = showClients ?? clients.size > 1

  const secondsOf = (entry: EntryItem) =>
    entry.endedAt
      ? entry.seconds
      : Math.max(0, Math.floor((current - entry.startedAt.getTime()) / 1000))
  const open = (entry: EntryItem) => {
    if (onEdit) {
      onEdit(entry)
    } else {
      setEditing(entry)
    }
  }

  const badge = (
    <Tooltip content="Überschneidet sich mit einem anderen Eintrag derselben Person">
      <span
        tabIndex={0}
        className="relative z-10 inline-flex items-center gap-1 text-xs text-warning outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        <AlertTriangle aria-hidden="true" className="size-3.5 shrink-0" />
        Überschneidung
      </span>
    </Tooltip>
  )
  const runningText = (
    <Tooltip content="Läuft gerade, im Timer bearbeiten">
      <span
        tabIndex={0}
        className="text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        läuft
      </span>
    </Tooltip>
  )

  const mobile = (
    <List>
      {entries.map((entry) => {
        const isRunning = !entry.endedAt
        const overlap = overlapping?.has(entry.id)
        const seconds = secondsOf(entry)
        const time = (
          <span className="shrink-0 tabular-nums">
            {formatDate(entry.startedAt, 'HH:mm')}–
            {entry.endedAt ? formatDate(entry.endedAt, 'HH:mm') : runningText}
          </span>
        )
        const title = entry.description || entry.project.name
        const subtitle = (
          <span className="flex flex-col gap-0.5">
            <span className="flex min-w-0 items-center gap-2">
              {entry.description && (
                <span className="truncate">{entry.project.name}</span>
              )}
              {showDate ? (
                <>
                  <span className="shrink-0">
                    <span className="hidden sm:inline">
                      {formatDate(entry.startedAt, 'EEE ')}
                    </span>
                    {formatDate(entry.startedAt, 'd. MMM')}
                  </span>
                  {time}
                </>
              ) : (
                <>
                  {showClient && (
                    <span className="hidden truncate text-faint sm:block">
                      {entry.client.name}
                    </span>
                  )}
                  {time}
                  {several && (
                    <span className="hidden truncate sm:block">
                      {entry.user.name}
                    </span>
                  )}
                </>
              )}
            </span>
            {overlap && (
              <span className="inline-flex items-center gap-1 text-warning">
                <AlertTriangle aria-hidden="true" className="size-3.5" />
                Überschneidung
              </span>
            )}
          </span>
        )
        const leading = <ProjectDot color={entry.project.color} />
        const aside = <DurationFigure seconds={seconds} unit="h" />

        return isRunning ? (
          <ListItem
            key={entry.id}
            leading={leading}
            title={title}
            subtitle={subtitle}
            aside={aside}
          />
        ) : (
          <ListRow
            key={entry.id}
            leading={leading}
            title={title}
            subtitle={subtitle}
            aside={aside}
            onClick={() => open(entry)}
          />
        )
      })}
    </List>
  )

  return (
    <>
      <Table
        mobile={mobile}
        className={cn(compact && '[&_thead]:sr-only', className)}
      >
        <colgroup>
          <col className="w-52" />
          <col />
          {several && <col className="w-28" />}
          {showDate && <col className="w-24" />}
          <col className="w-32" />
          <col className="w-24" />
          <col className="w-12 md:w-14" />
        </colgroup>
        <TableHeader cue>
          <TableHead>Projekt</TableHead>
          <TableHead>Beschreibung</TableHead>
          {several && <TableHead>Person</TableHead>}
          {showDate && <TableHead>Datum</TableHead>}
          <TableHead>Zeit</TableHead>
          <TableHead numeric>Dauer</TableHead>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => {
            const isRunning = !entry.endedAt
            const overlap = overlapping?.has(entry.id)
            const seconds = secondsOf(entry)

            const cells = (
              <>
                <TableCell>
                  <span className="flex min-w-0 items-center gap-2.5">
                    <ProjectDot color={entry.project.color} />
                    <span className="min-w-0">
                      <span className="block truncate">
                        {entry.project.name}
                      </span>
                      {showClient && (
                        <span className="block truncate text-xs text-faint">
                          {entry.client.name}
                        </span>
                      )}
                    </span>
                  </span>
                </TableCell>
                <TableCell>
                  <span className="block truncate">
                    {entry.description || (
                      <span className="text-faint">Ohne Beschreibung</span>
                    )}
                  </span>
                </TableCell>
                {several && (
                  <TableCell muted>
                    <span className="block truncate">{entry.user.name}</span>
                  </TableCell>
                )}
                {showDate && (
                  <TableCell muted className="whitespace-nowrap">
                    {formatDate(entry.startedAt, 'EEE d. MMM')}
                  </TableCell>
                )}
                <TableCell muted className="whitespace-nowrap">
                  <span className="flex flex-col items-start gap-1">
                    <span className="tabular-nums">
                      {formatDate(entry.startedAt, 'HH:mm')}–
                      {entry.endedAt
                        ? formatDate(entry.endedAt, 'HH:mm')
                        : runningText}
                    </span>
                    {overlap && badge}
                  </span>
                </TableCell>
                <TableCell numeric>
                  <DurationFigure seconds={seconds} unit="h" />
                </TableCell>
              </>
            )

            return isRunning ? (
              <TableRow key={entry.id}>
                {cells}
                <td className="w-12 border-b border-line md:w-14" />
              </TableRow>
            ) : (
              <TableRow
                key={entry.id}
                onActivate={() => open(entry)}
                label="Eintrag bearbeiten"
              >
                {cells}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      {!onEdit && (
        <EntryDialog
          open={Boolean(editing)}
          entry={editing}
          onClose={() => setEditing(undefined)}
        />
      )}
    </>
  )
}
