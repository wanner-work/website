import type RoundingMode from '@/types/worktime/RoundingMode'

interface Options {
  minutes: number
  mode: RoundingMode
}

// Rounds the duration between start and end to the configured step and
// returns the new end. Without a step, only milliseconds are dropped.
export default function roundEnd(start: Date, end: Date, options: Options) {
  const seconds = Math.floor((end.getTime() - start.getTime()) / 1000)

  if (options.minutes <= 0) {
    return new Date(start.getTime() + seconds * 1000)
  }

  const step = options.minutes * 60
  const steps = seconds / step
  const rounded =
    options.mode === 'up'
      ? Math.ceil(steps)
      : options.mode === 'down'
        ? Math.floor(steps)
        : Math.round(steps)

  return new Date(start.getTime() + rounded * step * 1000)
}
