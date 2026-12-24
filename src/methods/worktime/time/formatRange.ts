import formatDate from '@/methods/worktime/format/formatDate'
import type RangeKind from '@/types/worktime/RangeKind'

// A readable label for a period, e.g. "KW 51 · 14.–20. Dez. 2026".
export default function formatRange(
  kind: RangeKind | 'custom',
  from: Date,
  to: Date
) {
  const last = to.getTime() - 1

  if (kind === 'day') {
    return formatDate(from, 'EEEE, d. MMMM yyyy')
  }

  if (kind === 'week') {
    return `KW ${formatDate(from, 'I')} · ${formatDate(from, 'd. MMM')} – ${formatDate(last, 'd. MMM yyyy')}`
  }

  if (kind === 'month') {
    return formatDate(from, 'MMMM yyyy')
  }

  if (kind === 'year') {
    return formatDate(from, 'yyyy')
  }

  return `${formatDate(from, 'd. MMM yyyy')} – ${formatDate(last, 'd. MMM yyyy')}`
}
