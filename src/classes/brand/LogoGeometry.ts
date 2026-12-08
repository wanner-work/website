import LOGO from '@/constants/LOGO'
import type LogoPoint from '@/interfaces/brand/LogoPoint'
import getConstructionLines from '@/methods/brand/getConstructionLines'
import getLogoEdges from '@/methods/brand/getLogoEdges'

// The corners of the logo as the visitor drags them, and everything derived
// from them. Corners are numbered in the flat order of LOGO.shapes, which is
// also the order of getLogoEdges: edge n starts at corner n.
export default class LogoGeometry {
  readonly origin = LOGO.shapes.map((shape) =>
    shape.points.map((point) => ({ ...point }))
  )
  readonly places = this.origin.flatMap((points, shape) =>
    points.map((_, point) => ({ shape, point }))
  )
  readonly owners = this.places.map((place) => place.shape)
  shapes = this.origin.map((points) => points.map((point) => ({ ...point })))
  edges = getLogoEdges(this.shapes)
  vertices = this.shapes.flat()
  centres = this.getCentres()

  getOrigin(index: number) {
    const { shape, point } = this.places[index]

    return this.origin[shape][point]
  }

  move(index: number, to: LogoPoint) {
    const { shape, point } = this.places[index]

    this.shapes[shape][point] = { x: to.x, y: to.y }
    this.edges = getLogoEdges(this.shapes)
    this.vertices = this.shapes.flat()
    this.centres = this.getCentres()
  }

  isMoved(index: number) {
    const vertex = this.vertices[index]
    const origin = this.getOrigin(index)

    return Math.hypot(vertex.x - origin.x, vertex.y - origin.y) > 0.01
  }

  isDeformed() {
    return this.vertices.some((_, index) => this.isMoved(index))
  }

  // The two edges that meet at a corner: the one starting there first.
  getEdges(index: number) {
    const { shape, point } = this.places[index]
    const count = this.shapes[shape].length

    return [index, index - point + ((point + count - 1) % count)]
  }

  getLines() {
    return getConstructionLines(this.shapes)
  }

  getPath(shape: number) {
    const round = (value: number) => String(Math.round(value * 10000) / 10000)

    return `${this.shapes[shape]
      .map(
        (point, index) =>
          `${index === 0 ? 'M' : 'L'}${round(point.x)} ${round(point.y)}`
      )
      .join('')}Z`
  }

  private getCentres() {
    return this.shapes.map((points) => ({
      x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
      y: points.reduce((sum, point) => sum + point.y, 0) / points.length
    }))
  }
}
