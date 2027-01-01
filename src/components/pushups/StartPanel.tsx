import { useState } from 'react'
import Figure from '@/components/admin/figure/Figure'
import Input from '@/components/admin/ui/Input'
import BOARD_LAYOUT from '@/constants/pushups/BOARD_LAYOUT'
import PUSHUPS from '@/constants/pushups/PUSHUPS'
import useNow from '@/hooks/admin/useNow'
import usePushupMutations from '@/hooks/pushups/usePushupMutations'
import formatPeriodDate from '@/methods/admin/period/formatPeriodDate'
import cn from '@/methods/ui/cn'

const cell =
  'flex h-14 cursor-pointer touch-manipulation items-center justify-center bg-background text-body tabular-nums transition-colors duration-200 ease-glide select-none hover:bg-surface focus-visible:-outline-offset-2'

// The start of a challenge, in the frame of the board: the count of day 1
// as the big figure, editable in place, presets and the start as joined
// cells, and what the count leads to as the bottom row.
export default function StartPanel() {
  const { start } = usePushupMutations()
  const now = useNow(false)
  const [text, setText] = useState(String(PUSHUPS.defaultStart))
  const parsed = Number.parseInt(text, 10)
  const count = parsed > 0 && parsed <= PUSHUPS.maxStart ? parsed : undefined
  const shown = count ?? 0
  const outlook = [
    { label: 'Morgen', value: shown + 1 },
    { label: 'Tag 30', value: shown + 29 },
    { label: 'Nach 30 Tagen', value: 30 * shown + 435 }
  ]

  return (
    <form
      aria-label="Challenge starten"
      className="border border-line"
      onSubmit={(event) => {
        event.preventDefault()

        if (count) {
          start.mutate({ startCount: count })
        }
      }}
    >
      <div className="px-4 py-5 md:px-6 md:py-6">
        <div className="flex min-h-11 flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-body font-medium">Neue Challenge</h2>
          <span className="text-sm text-muted">
            Ab heute, {formatPeriodDate(now, 'EEEE, d. MMMM')}
          </span>
        </div>
        <label className="mt-6 flex flex-col gap-2 md:mt-8">
          <span className="text-sm text-muted">Push-ups am ersten Tag</span>
          <input
            name="start"
            type="number"
            inputMode="numeric"
            required
            min={1}
            max={PUSHUPS.maxStart}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onFocus={(event) => event.target.select()}
            className={cn(
              BOARD_LAYOUT.startFigure,
              'w-48 [appearance:textfield] border-b border-transparent bg-transparent text-hero font-medium tabular-nums outline-none transition-colors hover:border-line focus:border-foreground [&::-webkit-inner-spin-button]:appearance-none md:w-60'
            )}
          />
        </label>
      </div>
      <div className={BOARD_LAYOUT.startControls}>
        {PUSHUPS.startPresets.map((value) => (
          <button
            key={value}
            type="button"
            data-ruido="select"
            aria-pressed={value === count}
            className={cn(cell, value === count && 'bg-surface')}
            onClick={() => setText(String(value))}
          >
            {value}
          </button>
        ))}
        {/* Any other count; empty while a preset is chosen. */}
        <Input
          type="number"
          inputMode="numeric"
          min={1}
          max={PUSHUPS.maxStart}
          value={
            count !== undefined && PUSHUPS.startPresets.includes(count)
              ? ''
              : text
          }
          onChange={(event) => setText(event.target.value)}
          placeholder="Andere Zahl"
          aria-label="Andere Zahl am ersten Tag"
          size="lg"
          bare
          className="col-span-5 h-14 md:col-span-1"
        />
        <button
          type="submit"
          data-ruido="toggle"
          data-ruido-emphasis="strong"
          disabled={!count || start.isPending}
          className="col-span-5 flex h-14 cursor-pointer touch-manipulation items-center justify-center bg-foreground px-5 text-sm font-medium text-background transition duration-200 ease-glide select-none hover:opacity-90 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-background active:scale-95 disabled:cursor-default disabled:opacity-40 md:col-span-1"
        >
          {start.isPending ? 'Wird gestartet …' : 'Challenge starten'}
        </button>
      </div>
      <dl className={BOARD_LAYOUT.stats}>
        {outlook.map((item) => (
          <div key={item.label} className={BOARD_LAYOUT.stat}>
            <dt className="truncate text-xs text-muted">{item.label}</dt>
            <dd className="mt-1">
              <Figure value={item.value} size="lead" />
            </dd>
          </div>
        ))}
      </dl>
    </form>
  )
}
