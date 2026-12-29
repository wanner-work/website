import type PeriodRange from '@/interfaces/admin/PeriodRange'
import type PeriodTitle from '@/interfaces/admin/PeriodTitle'
import formatPeriodDate from './formatPeriodDate'

// The title of a period in German, as two separate elements: "KW 52" and
// "21.–27. Dezember 2026", "Dezember 2026", "2026", "Alles" and
// "Nov. 2025 – Dez. 2026" or "1. Dez. – 31. Dez. 2026".
export default function getPeriodTitle(range: PeriodRange): PeriodTitle {
  const last = range.to.getTime() - 1

  if (range.view === 'day') {
    return { title: formatPeriodDate(range.from, 'EEEE, d. MMMM yyyy') }
  }

  if (range.view === 'week') {
    const sameMonth =
      formatPeriodDate(range.from, 'yyyy-MM') ===
      formatPeriodDate(last, 'yyyy-MM')
    const sameYear =
      formatPeriodDate(range.from, 'yyyy') === formatPeriodDate(last, 'yyyy')
    const start = formatPeriodDate(range.from, 'd.')
    const end = formatPeriodDate(last, 'd. MMMM yyyy')
    const detail = sameMonth
      ? `${start}–${end}`
      : sameYear
        ? `${formatPeriodDate(range.from, 'd. MMM')} – ${formatPeriodDate(last, 'd. MMM yyyy')}`
        : `${formatPeriodDate(range.from, 'd. MMM yyyy')} – ${formatPeriodDate(last, 'd. MMM yyyy')}`

    return { title: `KW ${formatPeriodDate(range.from, 'I')}`, detail }
  }

  if (range.view === 'month') {
    return { title: formatPeriodDate(range.from, 'MMMM yyyy') }
  }

  if (range.view === 'year') {
    return { title: formatPeriodDate(range.from, 'yyyy') }
  }

  if (range.view === 'all') {
    const start = formatPeriodDate(range.from, 'MMM yyyy')
    const end = formatPeriodDate(last, 'MMM yyyy')

    return {
      title: 'Alles',
      detail: start === end ? start : `${start} – ${end}`
    }
  }

  return {
    title: `${formatPeriodDate(range.from, 'd. MMM')} – ${formatPeriodDate(last, 'd. MMM yyyy')}`
  }
}
