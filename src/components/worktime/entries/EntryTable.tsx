import { AlertTriangle } from 'lucide-react'
import { useState } from 'react'
import ProjectPill from '@/components/worktime/ui/ProjectPill'
import useNow from '@/hooks/worktime/useNow'
import useUsers from '@/hooks/worktime/useUsers'
import cn from '@/methods/ui/cn'
import formatDate from '@/methods/worktime/format/formatDate'
import formatDuration from '@/methods/worktime/format/formatDuration'
import type EntryItem from '@/types/worktime/EntryItem'
import EntryDialog from './EntryDialog'

interface Props {
  entries: EntryItem[]
  showDate?: boolean
  compact?: boolean
  overlapping?: Set<string>
}

// The table of the reference's "Recent Transactions". A click on a row opens
// the entry for editing; the running timer is edited in the timer bar.
export default function EntryTable({
  entries,
  showDate,
  compact,
  overlapping
}: Props) {
  const [editing, setEditing] = useState<EntryItem>()
  const running = entries.some((entry) => !entry.endedAt)
  const now = useNow(running)
  const { several } = useUsers()

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-2xl table-fixed border-separate border-spacing-0 text-sm">
          <colgroup>
            <col className="w-1/4" />
            <col />
            {several && <col className="w-36" />}
            {showDate && <col className="w-32" />}
            <col className="w-40" />
            <col className="w-24" />
          </colgroup>
          <thead className={cn(compact && 'sr-only')}>
            <tr className="text-left font-mono text-meta text-faint">
              <th className="border-b border-line py-2.5 pl-2 font-normal">
                Projekt
              </th>
              <th className="border-b border-line py-2.5 font-normal">
                Beschreibung
              </th>
              {several && (
                <th className="border-b border-line py-2.5 font-normal">
                  Person
                </th>
              )}
              {showDate && (
                <th className="border-b border-line py-2.5 font-normal">
                  Datum
                </th>
              )}
              <th className="border-b border-line py-2.5 font-normal">Zeit</th>
              <th className="border-b border-line py-2.5 pr-2 text-right font-normal">
                Dauer
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => {
              const seconds = entry.endedAt
                ? entry.seconds
                : Math.floor((now - entry.startedAt.getTime()) / 1000)

              return (
                <tr
                  key={entry.id}
                  data-ruido="tap"
                  tabIndex={entry.endedAt ? 0 : -1}
                  onClick={() => entry.endedAt && setEditing(entry)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && entry.endedAt) {
                      setEditing(entry)
                    }
                  }}
                  className={cn(
                    'group transition-colors outline-none focus-visible:bg-surface',
                    entry.endedAt && 'cursor-pointer hover:bg-surface'
                  )}
                >
                  <td className="border-b border-line py-3 pr-4 pl-2">
                    <ProjectPill
                      name={entry.project.name}
                      color={entry.project.color}
                      client={entry.client.name}
                      stacked
                    />
                  </td>
                  <td className="truncate border-b border-line py-3 pr-4">
                    {entry.description || (
                      <span className="text-faint">Ohne Beschreibung</span>
                    )}
                  </td>
                  {several && (
                    <td className="truncate border-b border-line py-3 pr-4 text-muted">
                      {entry.user?.name ?? '–'}
                    </td>
                  )}
                  {showDate && (
                    <td className="border-b border-line py-3 pr-4 whitespace-nowrap text-muted">
                      {formatDate(entry.startedAt, 'EEE d. MMM')}
                    </td>
                  )}
                  <td className="border-b border-line py-3 pr-4 whitespace-nowrap text-muted tabular-nums">
                    <span className="inline-flex items-center gap-2">
                      {formatDate(entry.startedAt, 'HH:mm')}–
                      {entry.endedAt ? (
                        formatDate(entry.endedAt, 'HH:mm')
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-foreground">
                          <span className="size-1.5 animate-pulse-dot bg-foreground" />
                          läuft
                        </span>
                      )}
                      {overlapping?.has(entry.id) && (
                        <AlertTriangle
                          className="size-3.5 text-warning"
                          aria-label="Überschneidet sich mit einem anderen Eintrag derselben Person"
                        />
                      )}
                    </span>
                  </td>
                  <td className="border-b border-line py-3 pr-2 text-right tabular-nums">
                    {formatDuration(seconds)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <EntryDialog
        open={Boolean(editing)}
        entry={editing}
        onClose={() => setEditing(undefined)}
      />
    </>
  )
}
