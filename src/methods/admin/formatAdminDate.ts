// A date in the English admin, e.g. "24 Dec 2026" or with `time` "24 Dec 2026, 07:05".
export default function formatAdminDate(date: Date | string, time = false) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(time && { hour: '2-digit', minute: '2-digit' }),
    timeZone: 'Europe/Zurich'
  }).format(new Date(date))
}
