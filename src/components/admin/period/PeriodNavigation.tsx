import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useEffectEvent } from 'react'
import Input from '@/components/admin/ui/Input'
import Segmented from '@/components/admin/ui/Segmented'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import PERIOD from '@/constants/admin/PERIOD'
import type Period from '@/interfaces/admin/Period'

interface Props {
  // The object returned by usePeriod.
  period: Period
  // ← → for previous/next, H for today (disabled while typing in a field).
  shortcuts?: boolean
}

// The period header of a page: the period title flush left, then back,
// «Heute» and forward as joined cells in one hairline frame, and the view
// switch framed the same way. In the custom view the title gives way to the
// two date fields. On phones the title shares its row with the steps and the
// view switch fills the width below it.
export default function PeriodNavigation({ period, shortcuts = true }: Props) {
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (period.view === 'all') {
      return
    }

    const target = event.target

    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      (target instanceof Element &&
        target.closest(
          'input, textarea, select, dialog, [contenteditable], [role=dialog], [role=menu], [role=listbox]'
        ))
    ) {
      return
    }

    const key = event.key.toLowerCase()

    if (event.key === 'ArrowLeft') {
      period.previous()
    } else if (event.key === 'ArrowRight') {
      period.next()
    } else if (key === 'h') {
      period.today()
    } else {
      return
    }

    event.preventDefault()
  })

  useEffect(() => {
    if (!shortcuts) {
      return
    }

    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [shortcuts])

  const step =
    'inline-flex size-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center text-muted transition-colors duration-200 ease-glide hover:text-foreground focus-visible:-outline-offset-2 md:size-9 [&_svg]:size-4'

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-4">
      {period.view === 'custom' ? (
        <div className="mr-auto flex flex-wrap items-center gap-x-4 gap-y-2">
          <label className="flex items-center gap-2 text-sm text-muted">
            <span>Von</span>
            <Input
              type="date"
              size="lg"
              value={period.range.fromDay}
              onChange={(event) =>
                period.setCustom({ from: event.target.value })
              }
              className="w-40 md:h-9"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">
            <span>Bis</span>
            <Input
              type="date"
              size="lg"
              value={period.range.toDay}
              onChange={(event) => period.setCustom({ to: event.target.value })}
              className="w-40 md:h-9"
            />
          </label>
        </div>
      ) : (
        <>
          <div className="mr-auto flex min-w-0 flex-1 flex-col md:flex-row md:items-baseline md:gap-3">
            <h2 className="truncate text-xl font-medium tracking-tight tabular-nums md:text-2xl">
              {period.title}
            </h2>
            {period.detail && (
              <span className="truncate text-sm text-muted tabular-nums">
                {period.detail}
              </span>
            )}
          </div>
          {period.view !== 'all' && (
            <div className="flex shrink-0 items-stretch divide-x divide-line border border-line">
              <Tooltip content={`${PERIOD.previous[period.view]} (←)`}>
                <button
                  type="button"
                  data-ruido="tap"
                  aria-label={PERIOD.previous[period.view]}
                  onClick={period.previous}
                  className={step}
                >
                  <ChevronLeft />
                </button>
              </Tooltip>
              <button
                type="button"
                data-ruido="tap"
                disabled={period.isCurrent}
                onClick={period.today}
                className="inline-flex h-11 shrink-0 cursor-pointer touch-manipulation items-center px-4 text-sm text-muted transition-colors duration-200 ease-glide hover:text-foreground focus-visible:-outline-offset-2 disabled:cursor-default disabled:text-faint disabled:hover:text-faint md:h-9"
              >
                {PERIOD.today}
              </button>
              <Tooltip content={`${PERIOD.next[period.view]} (→)`}>
                <button
                  type="button"
                  data-ruido="tap"
                  aria-label={PERIOD.next[period.view]}
                  onClick={period.next}
                  className={step}
                >
                  <ChevronRight />
                </button>
              </Tooltip>
            </div>
          )}
        </>
      )}
      {period.views.length > 1 && (
        <Segmented
          label="Zeitraum"
          value={period.view}
          options={period.views.map((view) => ({
            value: view,
            label: PERIOD.labels[view]
          }))}
          onChange={period.setView}
          className="max-md:flex max-md:w-full"
        />
      )}
    </div>
  )
}
