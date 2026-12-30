// "2026-12-30" + 2 → "2027-01-01". Day keys are calendar days, so the
// arithmetic runs in UTC, where every day has 24 hours.
export default function shiftDay(day: string, days: number) {
  const date = new Date(`${day}T00:00:00Z`)

  date.setUTCDate(date.getUTCDate() + days)

  return date.toISOString().slice(0, 10)
}
