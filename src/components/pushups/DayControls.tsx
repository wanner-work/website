import { Check } from 'lucide-react'
import { useState } from 'react'
import Input from '@/components/admin/ui/Input'
import PUSHUPS from '@/constants/pushups/PUSHUPS'
import cn from '@/methods/ui/cn'
import type ChallengeDay from '@/types/pushups/ChallengeDay'

interface Props {
  day: ChallengeDay
  yesterday: boolean
  onAdd: (count: number) => void
  onConfirm: () => void
}

const cell =
  'flex h-14 cursor-pointer touch-manipulation items-center justify-center bg-background text-body tabular-nums transition-colors duration-200 ease-glide select-none hover:bg-surface active:bg-skeleton focus-visible:-outline-offset-2'

// The row under the day: quick buttons for usual sets, a field for any
// other count and the confirmation of the whole day, joined cells that sit
// flush in the frame of the board. On phones they stack in three rows.
export default function DayControls({
  day,
  yesterday,
  onAdd,
  onConfirm
}: Props) {
  const [count, setCount] = useState('')

  return (
    <form
      className="grid grid-cols-4 gap-px border-t border-line bg-line md:grid-cols-3"
      onSubmit={(event) => {
        event.preventDefault()

        const value = Number.parseInt(count, 10)

        if (value > 0) {
          onAdd(value)
          setCount('')
        }
      }}
    >
      <div className="contents md:grid md:grid-cols-4 md:gap-px">
        {PUSHUPS.quick.map((value) => (
          <button
            key={value}
            type="button"
            data-ruido="tap"
            aria-label={`${value} Push-ups eintragen`}
            className={cell}
            onClick={() => onAdd(value)}
          >
            +{value}
          </button>
        ))}
      </div>
      <Input
        name="count"
        type="number"
        inputMode="numeric"
        min={1}
        max={PUSHUPS.maxSet}
        value={count}
        onChange={(event) => setCount(event.target.value)}
        placeholder="Anzahl"
        aria-label="Anzahl Push-ups"
        size="lg"
        bare
        className="col-span-2 h-14 md:col-span-1"
      />
      <div className="contents md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)] md:gap-px">
        <button
          type="submit"
          data-ruido="tap"
          disabled={!count}
          className={cn(
            cell,
            'col-span-2 px-2 text-sm disabled:cursor-default disabled:text-faint disabled:hover:bg-background md:col-span-1'
          )}
        >
          Eintragen
        </button>
        {day.complete ? (
          <span className="col-span-4 flex h-14 items-center justify-center gap-2 bg-background px-2 text-sm text-muted md:col-span-1">
            <Check aria-hidden="true" className="size-4 shrink-0" />
            Bestätigt
          </span>
        ) : (
          <button
            type="button"
            data-ruido="toggle"
            data-ruido-emphasis="strong"
            className="col-span-4 flex h-14 cursor-pointer touch-manipulation items-center justify-center gap-2 bg-foreground px-2 text-sm leading-tight font-medium text-background transition duration-200 ease-glide select-none hover:opacity-90 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-background active:scale-95 md:col-span-1"
            onClick={onConfirm}
          >
            <Check
              aria-hidden="true"
              className="size-4 shrink-0"
              strokeWidth={2.5}
            />
            {yesterday ? 'Gestern bestätigen' : 'Tag bestätigen'}
          </button>
        )}
      </div>
    </form>
  )
}
