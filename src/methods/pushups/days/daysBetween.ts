// Whole days from one day key to another: ("2026-12-29", "2026-12-30") → 1.
export default function daysBetween(from: string, to: string) {
  return Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) /
      86_400_000
  )
}
