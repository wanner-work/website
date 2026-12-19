// The value of a CSS cubic-bezier() curve, given as its four control
// values, at a progress between 0 and 1.
export default function easeCurve(curve: number[], progress: number) {
  const [x1, y1, x2, y2] = curve

  if (progress <= 0) {
    return 0
  }

  if (progress >= 1) {
    return 1
  }

  const at = (first: number, second: number, t: number) =>
    3 * first * t * (1 - t) ** 2 + 3 * second * t ** 2 * (1 - t) + t ** 3
  let low = 0
  let high = 1

  for (let step = 0; step < 24; step++) {
    const middle = (low + high) / 2

    if (at(x1, x2, middle) < progress) {
      low = middle
    } else {
      high = middle
    }
  }

  return at(y1, y2, (low + high) / 2)
}
