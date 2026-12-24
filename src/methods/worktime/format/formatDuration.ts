// 5400 → "1:30". Hours are not capped at 24.
export default function formatDuration(seconds: number) {
  const minutes = Math.floor(Math.max(0, seconds) / 60)
  const hours = Math.floor(minutes / 60)

  return `${hours}:${String(minutes % 60).padStart(2, '0')}`
}
