import { useState } from 'react'
import type ChallengeColumn from '@/interfaces/pushups/ChallengeColumn'
import formatDay from '@/methods/pushups/days/formatDay'
import shiftDay from '@/methods/pushups/days/shiftDay'
import cn from '@/methods/ui/cn'
import type ChallengeDay from '@/types/pushups/ChallengeDay'

interface Props {
  days: ChallengeDay[]
  // The day that ended the challenge, in danger.
  missed?: string | null
  // How many coming days to show as dashed steps (a running challenge).
  ahead?: number
}

const WINDOW = 28

// The challenge as a staircase: one column per day, as high as its target,
// filled as far as it got. Done days are ink, the running day is outlined,
// coming days are dashed outlines, so the rise is visible from day 1. Long
// challenges show their last four weeks. Hovering or tapping a column names
// its day below.
export default function DayChart({ days, missed, ahead = 0 }: Props) {
  const [active, setActive] = useState<number | null>(null)
  const last = days.at(-1)
  const coming: ChallengeColumn[] = last
    ? Array.from({ length: ahead }, (_, index) => ({
        day: shiftDay(last.day, index + 1),
        number: last.number + index + 1,
        target: last.target + index + 1,
        done: 0,
        complete: false,
        future: true
      }))
    : []
  const columns: ChallengeColumn[] = [
    ...days
      .slice(-Math.max(1, WINDOW - ahead))
      .map((day) => ({ ...day, future: false })),
    ...coming
  ]
  const max = Math.max(...columns.map((column) => column.target))
  const shown = active === null ? undefined : columns[active]
  const labelled = (index: number) =>
    columns.length <= 14 ||
    index === 0 ||
    index === columns.length - 1 ||
    columns[index]!.number % 7 === 0

  return (
    <div className="flex flex-col gap-3">
      <div
        role="img"
        aria-label={`${days.filter((day) => day.complete).length} von ${days.length} Tagen geschafft`}
        className="flex h-40 items-end gap-1 pb-6 sm:gap-1.5"
        onPointerLeave={() => setActive(null)}
      >
        {columns.map((column, index) => {
          const running =
            !column.future &&
            !column.complete &&
            index === days.length - 1 &&
            column.day !== missed
          const fill = column.complete
            ? 100
            : Math.min(100, (column.done / column.target) * 100)

          return (
            <span
              key={column.day}
              onPointerEnter={() => setActive(index)}
              onPointerDown={() => setActive(index)}
              className="relative flex h-full max-w-10 min-w-0 flex-1 cursor-default items-end"
            >
              <span
                className={cn(
                  'relative h-bar w-full overflow-hidden transition-opacity duration-200',
                  column.future
                    ? 'border border-dashed border-faint'
                    : column.day === missed
                      ? 'bg-danger'
                      : 'bg-skeleton',
                  running && 'ring-1 ring-foreground ring-inset',
                  active === index && 'opacity-70'
                )}
                style={{ '--bar-height': `${(column.target / max) * 100}%` }}
              >
                {!column.future && column.day !== missed && fill > 0 && (
                  <span
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-bar transition-all duration-700 ease-glide motion-reduce:transition-none',
                      column.complete ? 'bg-foreground' : 'bg-faint'
                    )}
                    style={{ '--bar-height': `${fill}%` }}
                  />
                )}
              </span>
              {labelled(index) && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-6 left-1/2 -translate-x-1/2 text-note whitespace-nowrap tabular-nums',
                    running ? 'text-foreground' : 'text-faint'
                  )}
                >
                  {column.number}
                </span>
              )}
            </span>
          )
        })}
      </div>
      <p
        aria-hidden="true"
        className="flex min-h-5 flex-wrap gap-x-3 text-sm text-muted tabular-nums"
      >
        {shown && (
          <>
            <span className="text-foreground">Tag {shown.number}</span>
            <span>{formatDay(shown.day, 'EEEE, d. MMMM')}</span>
            <span>
              {shown.future
                ? `${shown.target} Push-ups`
                : `${shown.done} von ${shown.target}`}
            </span>
          </>
        )}
      </p>
    </div>
  )
}
