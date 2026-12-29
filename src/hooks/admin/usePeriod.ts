import { useNavigate, useSearch } from '@tanstack/react-router'
import { useMemo } from 'react'
import type Period from '@/interfaces/admin/Period'
import type PeriodBounds from '@/interfaces/admin/PeriodBounds'
import getPeriodRange from '@/methods/admin/period/getPeriodRange'
import getPeriodTitle from '@/methods/admin/period/getPeriodTitle'
import type PeriodView from '@/types/admin/PeriodView'
import useNow from './useNow'

interface Options {
  views?: PeriodView[]
  defaultView?: PeriodView
  // First and last entry of the selection for the `all` view; null means no
  // entries (falls back to the current month), undefined means still loading.
  bounds?: PeriodBounds | null
}

interface Search {
  period?: unknown
  offset?: unknown
  from?: unknown
  to?: unknown
}

const DEFAULT_VIEWS: PeriodView[] = ['week', 'month', 'year', 'custom']
const DAY = /^\d{4}-\d{2}-\d{2}$/

// The period of a page in the URL: `period` (week, month, year, all,
// custom), `offset` (periods from today) and for custom `from` / `to`
// ("yyyy-MM-dd"). Navigation pushes history entries, so the back button
// returns to the previous period; typing in the custom date fields replaces
// the entry. Pages opt into the `all` view through `views`.
export default function usePeriod(options: Options = {}): Period {
  const search = useSearch({ strict: false }) as unknown as Search
  const navigate = useNavigate()
  const now = useNow(false)
  const views = options.views?.length ? options.views : DEFAULT_VIEWS
  const fallback =
    options.defaultView && views.includes(options.defaultView)
      ? options.defaultView
      : views[0]!
  const bounds = options.bounds
  const view: PeriodView =
    typeof search.period === 'string' &&
    views.includes(search.period as PeriodView)
      ? (search.period as PeriodView)
      : fallback
  const rawOffset =
    typeof search.offset === 'number' ? search.offset : Number(search.offset)
  const offset =
    view !== 'custom' && view !== 'all' && Number.isFinite(rawOffset)
      ? Math.trunc(rawOffset)
      : 0
  const from =
    view === 'custom' &&
    typeof search.from === 'string' &&
    DAY.test(search.from)
      ? search.from
      : undefined
  const to =
    view === 'custom' && typeof search.to === 'string' && DAY.test(search.to)
      ? search.to
      : undefined

  const range = useMemo(
    () => getPeriodRange({ view, anchor: now, offset, from, to, bounds }),
    [view, now, offset, from, to, bounds]
  )
  const heading = useMemo(() => {
    const title = getPeriodTitle(range)

    return view === 'all' && !bounds ? { title: title.title } : title
  }, [range, view, bounds])

  const update = (patch: Record<string, unknown>, replace = false) => {
    // The hook is route-agnostic, so its search updater cannot be typed
    // against one route's search schema; the updater works for every route.
    const search = (current: Record<string, unknown>) => {
      const next = { ...current }

      for (const [key, value] of Object.entries(patch)) {
        if (value === undefined) {
          delete next[key]
        } else {
          next[key] = value
        }
      }

      return next
    }

    void navigate({ search: search as never, replace })
  }

  const setView = (next: PeriodView) => {
    if (next === view) {
      return
    }

    if (next === 'custom') {
      update({
        period: next === fallback ? undefined : next,
        offset: undefined,
        from: range.fromDay,
        to: range.toDay
      })
    } else {
      update({
        period: next === fallback ? undefined : next,
        offset: undefined,
        from: undefined,
        to: undefined
      })
    }
  }

  const previous = () => {
    if (view !== 'custom' && view !== 'all') {
      update({ offset: offset - 1 })
    }
  }

  const next = () => {
    if (view !== 'custom' && view !== 'all') {
      update({ offset: offset + 1 })
    }
  }

  const today = () => {
    if (view === 'all') {
      return
    }

    if (view === 'custom') {
      update({
        period: fallback === 'custom' ? undefined : fallback,
        offset: undefined,
        from: undefined,
        to: undefined
      })
    } else {
      update({ offset: undefined })
    }
  }

  const setCustom = (days: { from?: string; to?: string }) => {
    update(
      {
        period: fallback === 'custom' ? undefined : 'custom',
        offset: undefined,
        from: days.from ?? range.fromDay,
        to: days.to ?? range.toDay
      },
      true
    )
  }

  return {
    view,
    views,
    offset,
    range,
    title: heading.title,
    detail: heading.detail,
    isCurrent: view !== 'custom' && view !== 'all' && offset === 0,
    setView,
    previous,
    next,
    today,
    setCustom
  }
}
