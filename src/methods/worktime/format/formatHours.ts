import TIME from '@/constants/worktime/TIME'

interface Options {
  digits?: number
}

// 5400 → "1.50", decimal hours in Swiss notation.
export default function formatHours(seconds: number, options: Options = {}) {
  const digits = options.digits ?? 2

  return new Intl.NumberFormat(TIME.locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(seconds / 3600)
}
