// Moves a calendar day ("yyyy-MM-dd") by a number of days.
export default function addDays(day: string, count: number) {
  const date = new Date(`${day}T00:00:00Z`)

  date.setUTCDate(date.getUTCDate() + count)

  return date.toISOString().slice(0, 10)
}
