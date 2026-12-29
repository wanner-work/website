// The vertical axis of a bar chart: a round step (1, 2, 2.5 or 5 times a
// power of ten hours, down to 15 minutes) and the ticks from 0 up to a round
// top that holds the largest value. In seconds, at most four intervals.
export default function getChartAxis(maxSeconds: number) {
  const max = Math.max(maxSeconds, 3600)
  const target = max / 4 / 3600
  const magnitude = 10 ** Math.floor(Math.log10(target))
  const norm = target / magnitude
  const base = [1, 2, 2.5, 5, 10].find((step) => step >= norm - 1e-9) ?? 10
  const step = Math.round(base * magnitude * 3600)
  const count = Math.ceil(max / step)

  return {
    max: step * count,
    ticks: Array.from({ length: count + 1 }, (_, index) => index * step)
  }
}
