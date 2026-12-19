// 5432 → "01:30:32", the running timer.
export default function formatClock(seconds: number) {
  const total = Math.floor(Math.max(0, seconds))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const rest = total % 60

  return [hours, minutes, rest]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')
}
