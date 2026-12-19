interface Options {
  cx: number
  cy: number
  radius: number
}

// SVG path of a circular arc between two angles in degrees, 0° pointing
// right and angles growing clockwise.
export default function describeArc(
  start: number,
  end: number,
  options: Options
) {
  const point = (angle: number) => {
    const radians = (angle * Math.PI) / 180

    return `${options.cx + options.radius * Math.cos(radians)} ${options.cy + options.radius * Math.sin(radians)}`
  }

  const large = end - start > 180 ? 1 : 0

  return `M ${point(start)} A ${options.radius} ${options.radius} 0 ${large} 1 ${point(end)}`
}
