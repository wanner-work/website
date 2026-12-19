import { type RefObject, useEffect } from 'react'
import LogoGeometry from '@/classes/brand/LogoGeometry'
import LOGO from '@/constants/LOGO'
import MOTION from '@/constants/MOTION'
import type CornerDrag from '@/interfaces/brand/CornerDrag'
import type CornerTween from '@/interfaces/brand/CornerTween'
import type CursorMove from '@/interfaces/brand/CursorMove'
import type LogoPoint from '@/interfaces/brand/LogoPoint'
import getCursorFrame from '@/methods/brand/getCursorFrame'
import getNearestEdge from '@/methods/brand/getNearestEdge'
import getNearestVertex from '@/methods/brand/getNearestVertex'
import getTidyMoves from '@/methods/brand/getTidyMoves'
import isInsidePolygon from '@/methods/brand/isInsidePolygon'
import snapPoint from '@/methods/brand/snapPoint'
import type CursorPhase from '@/types/CursorPhase'
import type IntroPhase from '@/types/IntroPhase'

// Drives the construction hero after mount: measures the nearest edge and
// vertex under the pointer, slides the shapes along their own slant, tours
// the measurements on touch screens and lets the corners be dragged (or
// moved with the arrow keys) to deform the shapes. Opens with an intro: the
// drawing comes in with one corner dragged out (see HeroDrawing), then a
// cursor drags it home. When the visitor leaves the logo deformed and the
// hero alone for a while, the same cursor tidies it up, one corner after
// another; if the visitor moves another corner meanwhile, it waits for them
// at the end of its move and tidies that one too. Writes to the DOM directly, so nothing
// re-renders and the prerendered markup stays as it is.
export default function useConstruction(
  sectionRef: RefObject<HTMLElement | null>,
  markRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const section = sectionRef.current
    const mark = markRef.current

    if (!section || !mark) {
      return
    }

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const hover = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const geometry = new LogoGeometry()
    const { owners } = geometry
    // Where the shapes were drawn, for their slide.
    const centres = geometry.centres
    // Each shape slides along its long outer edge, as it was drawn.
    const rails = [3, 7, 9].map((index) => {
      const edge = geometry.edges[index]
      const length = Math.hypot(
        edge.to.x - edge.from.x,
        edge.to.y - edge.from.y
      )

      return {
        x: (edge.to.x - edge.from.x) / length,
        y: (edge.to.y - edge.from.y) / length
      }
    })
    // The drawing is prerendered with the corner of the intro dragged out.
    geometry.move(LOGO.intro.vertex, LOGO.intro.from)

    const find = (name: string) =>
      section.querySelector<SVGElement | HTMLElement>(`[data-part="${name}"]`)
    const set = (name: string, attributes: Record<string, number | string>) => {
      const element = find(name)

      for (const [key, value] of Object.entries(attributes)) {
        element?.setAttribute(
          key,
          typeof value === 'number' ? value.toFixed(2) : value
        )
      }
    }
    const write = (name: string, text: string) => {
      const element = find(name)

      if (element && element.textContent !== text) {
        element.textContent = text
      }
    }
    const segment = (from: LogoPoint, to: LogoPoint) => ({
      x1: from.x,
      y1: from.y,
      x2: to.x,
      y2: to.y
    })
    const toggle = (name: string, on: boolean) => {
      find(name)?.toggleAttribute('data-on', on)
    }
    const shapes = LOGO.shapes.map((_, index) => find(`shape-${index}`))
    const outlines = LOGO.shapes.map((_, index) => find(`outline-${index}`))
    const fills = LOGO.shapes.map((_, index) => find(`fill-${index}`))
    const lines = geometry.getLines().map((_, index) => find(`line-${index}`))
    const corners = geometry.vertices.map((_, index) =>
      section.querySelector<SVGGElement>(`[data-part="corner-${index}"]`)
    )
    const shift = LOGO.shapes.map(() => ({ x: 0, y: 0, target: 0, current: 0 }))
    const active = { edge: -1, vertex: -1 }
    let box = { x: 0, y: 0, scale: 1, width: 0, height: 0 }
    let frame = 0
    let pointer: LogoPoint | null = null
    let drag: CornerDrag | null = null
    let tween: CornerTween | null = null
    let focused = -1
    // The touch tour waits until this time after the last interaction.
    let quiet = 0
    // The intro: its step and the last pointer move over the hero, replayed
    // once it is over.
    let phase: IntroPhase | null = 'reveal'
    let waiting: PointerEvent | null = null
    // The cursor of the intro and the tidy-up: the corners it drags home,
    // when it starts (performance.now()) and the corner it holds.
    let moves: CursorMove[] = []
    let cursorStart = -1
    let carried = -1
    // The tidy-up: its step, the timer that waits for the hero to be left
    // alone and whether the hero can be seen.
    let tidy: CursorPhase | null = null
    let idle = 0
    // While it runs: how far the cursor was in its last frame, where it waits
    // (-1 if it doesn't), the timer after the last arrow key on another
    // corner, the corner it is busy with and the move it is at.
    let shown = 0
    let paused = -1
    let wake = 0
    let busy = -1
    let turn = 0
    let visible = true
    let toured = false
    let disposed = false

    const measure = () => {
      const outer = section.getBoundingClientRect()
      const inner = mark.getBoundingClientRect()

      box = {
        x: inner.left - outer.left,
        y: inner.top - outer.top,
        scale: inner.width / LOGO.width,
        width: outer.width,
        height: outer.height
      }
    }

    // Logo units to hero pixels, including the current slide of a shape.
    const toPixel = (point: LogoPoint, shape = -1) => {
      const offset = shape < 0 ? { x: 0, y: 0 } : shift[shape]

      return {
        x: box.x + (point.x + offset.x) * box.scale,
        y: box.y + (point.y + offset.y) * box.scale
      }
    }

    const isOutside = (point: LogoPoint) =>
      geometry.shapes.every((points) => !isInsidePolygon(points, point))

    const renderRest = () => {
      const inset = box.width < 640 ? 16 : 24

      set('rest-top', { x: inset, y: box.y - 6 })
      set('rest-bottom', { x: inset, y: box.y + LOGO.height * box.scale - 6 })
      write('rest-top', 'y 0')
      write('rest-bottom', `y ${LOGO.height}`)
    }

    const renderEdge = () => {
      if (active.edge < 0) {
        return
      }

      const edge = geometry.edges[active.edge]
      const a = toPixel(edge.from, edge.shape)
      const b = toPixel(edge.to, edge.shape)
      const length = Math.hypot(b.x - a.x, b.y - a.y)
      const u = { x: (b.x - a.x) / length, y: (b.y - a.y) / length }
      const centre = toPixel(geometry.centres[edge.shape], edge.shape)
      const middle = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      const side =
        (middle.x - centre.x) * -u.y + (middle.y - centre.y) * u.x < 0 ? -1 : 1
      const n = { x: -u.y * side, y: u.x * side }
      const gap = 20
      const tick = { x: (u.x + n.x) * 3.5, y: (u.y + n.y) * 3.5 }
      const along = (point: LogoPoint, distance: number) => ({
        x: point.x + n.x * distance,
        y: point.y + n.y * distance
      })
      const from = along(a, gap)
      const to = along(b, gap)
      let rotation = (Math.atan2(u.y, u.x) * 180) / Math.PI

      if (rotation > 90) {
        rotation -= 180
      } else if (rotation <= -90) {
        rotation += 180
      }

      const label = along(middle, gap + 11)

      set('edge-rail', {
        x1: a.x - u.x * 4000,
        y1: a.y - u.y * 4000,
        x2: a.x + u.x * 4000,
        y2: a.y + u.y * 4000
      })
      set('edge-dimension', { x1: from.x, y1: from.y, x2: to.x, y2: to.y })
      set('edge-extension-from', segment(along(a, 5), along(a, gap + 5)))
      set('edge-extension-to', segment(along(b, 5), along(b, gap + 5)))
      set('edge-tick-from', {
        x1: from.x - tick.x,
        y1: from.y - tick.y,
        x2: from.x + tick.x,
        y2: from.y + tick.y
      })
      set('edge-tick-to', {
        x1: to.x - tick.x,
        y1: to.y - tick.y,
        x2: to.x + tick.x,
        y2: to.y + tick.y
      })
      set('edge-length', {
        transform: `translate(${label.x.toFixed(2)} ${label.y.toFixed(2)}) rotate(${rotation.toFixed(2)})`
      })
      write('edge-length', edge.length.toFixed(1))

      const angle = find('edge-angle')

      if (edge.angle < 1) {
        angle?.setAttribute('visibility', 'hidden')
        return
      }

      angle?.setAttribute('visibility', 'visible')

      // Put the angle at the end of the edge where its arc stays clear of
      // the shapes, measured against a horizontal reference.
      const radius = 30
      const candidates = [
        [edge.from, edge.to],
        [edge.to, edge.from]
      ]
        .map(([pivot, other]) => {
          const p = toPixel(pivot, edge.shape)
          const q = toPixel(other, edge.shape)
          const distance = Math.hypot(q.x - p.x, q.y - p.y)
          const e = { x: (q.x - p.x) / distance, y: (q.y - p.y) / distance }
          const r = { x: q.x > p.x ? 1 : -1, y: 0 }
          const bisector = { x: r.x + e.x, y: r.y + e.y }
          const size = Math.hypot(bisector.x, bisector.y)
          const m = { x: bisector.x / size, y: bisector.y / size }
          const probe = {
            x: pivot.x + (m.x * radius * 0.8) / box.scale,
            y: pivot.y + (m.y * radius * 0.8) / box.scale
          }

          return { p, e, r, clear: isOutside(probe), low: pivot.y }
        })
        .toSorted((first, second) =>
          first.clear === second.clear
            ? second.low - first.low
            : Number(second.clear) - Number(first.clear)
        )
      const { p, e, r } = candidates[0]
      const sweep = r.x * e.y - r.y * e.x > 0 ? 1 : 0
      const start = { x: p.x + r.x * radius, y: p.y }
      const end = { x: p.x + e.x * radius, y: p.y + e.y * radius }
      // The label sits near the reference line, clear of the dimension
      // line that runs parallel to the edge.
      const towards = { x: r.x * 0.75 + e.x * 0.25, y: r.y * 0.75 + e.y * 0.25 }
      const reach = Math.hypot(towards.x, towards.y)
      const text = {
        x: p.x + (towards.x / reach) * (radius + 24),
        y: p.y + (towards.y / reach) * (radius + 24)
      }

      set('edge-reference', {
        x1: p.x,
        y1: p.y,
        x2: p.x + r.x * (radius + 12),
        y2: p.y
      })
      set('edge-arc', {
        d: `M${start.x.toFixed(2)} ${start.y.toFixed(2)}A${radius} ${radius} 0 0 ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
      })
      set('edge-angle-label', { x: text.x, y: text.y })
      write('edge-angle-label', `${edge.angle.toFixed(1)}°`)
    }

    const renderVertex = () => {
      if (active.vertex < 0) {
        return
      }

      const vertex = geometry.vertices[active.vertex]
      const shape = owners[active.vertex]
      const p = toPixel(vertex, shape)
      const centre = toPixel(geometry.centres[shape], shape)
      // Labels go towards the outside of the shape, but stay in the hero
      // when a corner is dragged close to its edge.
      // The cursor sits below and right of the corner it holds.
      const right =
        active.vertex === carried && !drag
          ? false
          : p.x < 120
            ? true
            : p.x > box.width - 120
              ? false
              : p.x >= centre.x
      const below =
        p.y < 32 ? true : p.y > box.height - 32 ? false : p.y > centre.y

      set('vertex-position', {
        transform: `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`
      })
      set('vertex-label', {
        x: right ? 12 : -12,
        y: below ? 14 : -14,
        'text-anchor': right ? 'start' : 'end'
      })
      write('vertex-label', `${vertex.x.toFixed(1)}, ${vertex.y.toFixed(1)}`)
    }

    // The guides of a drag: the way from where the corner was drawn and a
    // solid line on every axis it snapped to.
    const renderDrag = () => {
      const held = drag ? drag.vertex : carried

      if (held < 0) {
        return
      }

      const shape = owners[held]
      const p = toPixel(geometry.vertices[held], shape)
      const o = toPixel(geometry.getOrigin(held), shape)

      set('drag-path', { x1: o.x, y1: o.y, x2: p.x, y2: p.y })
      set('drag-origin', {
        transform: `translate(${o.x.toFixed(2)} ${o.y.toFixed(2)})`
      })
      set('snap-x', { transform: `translate(${p.x.toFixed(2)} 0)` })
      set('snap-y', { transform: `translate(0 ${p.y.toFixed(2)})` })
    }

    const render = () => {
      renderEdge()
      renderVertex()
      renderDrag()
    }

    const show = (edge: number, vertex: number) => {
      const changed = edge !== active.edge || vertex !== active.vertex

      active.edge = edge
      active.vertex = vertex

      if (changed) {
        render()
      }

      toggle('edge', true)
      toggle('vertex', true)
    }

    const hide = () => {
      toggle('edge', false)
      toggle('vertex', false)
    }

    // Writes the current corners into the drawing: shapes, corner squares,
    // hit areas and the construction lines that run through them.
    const paint = () => {
      for (const index of geometry.shapes.keys()) {
        const d = geometry.getPath(index)

        outlines[index]?.setAttribute('d', d)
        fills[index]?.setAttribute('d', d)
      }

      for (const [index, corner] of corners.entries()) {
        const { x, y } = geometry.vertices[index]

        for (const line of corner?.querySelectorAll('line') ?? []) {
          line.setAttribute('x1', String(x))
          line.setAttribute('y1', String(y))
          line.setAttribute('x2', String(x))
          line.setAttribute('y2', String(y))
        }

        corner?.querySelector('circle')?.setAttribute('cx', String(x))
        corner?.querySelector('circle')?.setAttribute('cy', String(y))
      }

      for (const [index, line] of geometry.getLines().entries()) {
        lines[index]?.setAttribute('x1', line.x1)
        lines[index]?.setAttribute('y1', line.y1)
        lines[index]?.setAttribute('x2', line.x2)
        lines[index]?.setAttribute('y2', line.y2)
      }
    }

    // After a change comes to rest: labels for assistive technology and
    // the reset button.
    const settle = () => {
      for (const [index, corner] of corners.entries()) {
        const { x, y } = geometry.vertices[index]

        corner?.setAttribute(
          'aria-label',
          `Corner ${x.toFixed(1)}, ${y.toFixed(1)}`
        )
      }

      toggle('reset', geometry.isDeformed() || tween !== null)
    }

    const describe = (vertex: number) => {
      const { x, y } = geometry.vertices[vertex]

      write('readout', `x ${x.toFixed(1)} y ${y.toFixed(1)}`)
    }

    // The edge measured for a corner: the longer of the two that meet
    // there, so its labels have room.
    const pickEdge = (vertex: number) => {
      const [first, second] = geometry.getEdges(vertex)

      return geometry.edges[first].length >= geometry.edges[second].length
        ? first
        : second
    }

    // Keeps a corner inside the hero, given in logo units.
    const clamp = (point: LogoPoint, shape: number) => {
      const inset = 8
      const offset = shift[shape]

      return {
        x: Math.min(
          Math.max(point.x, (inset - box.x) / box.scale - offset.x),
          (box.width - inset - box.x) / box.scale - offset.x
        ),
        y: Math.min(
          Math.max(point.y, (inset - box.y) / box.scale - offset.y),
          (box.height - inset - box.y) / box.scale - offset.y
        )
      }
    }

    // Moves the held corner to the pointer, snapping when close.
    const follow = () => {
      if (!drag) {
        return
      }

      const shape = owners[drag.vertex]
      const offset = shift[shape]
      const target = clamp(
        {
          x: drag.pointer.x - drag.grab.x - offset.x,
          y: drag.pointer.y - drag.grab.y - offset.y
        },
        shape
      )
      const snapped = snapPoint(target, {
        origin: geometry.getOrigin(drag.vertex),
        threshold: 6 / box.scale,
        step: LOGO.grid
      })

      geometry.move(drag.vertex, snapped)

      // Measure the longer edge at the corner, switching only once the other
      // is clearly longer so the measurement does not flicker.
      const other = geometry
        .getEdges(drag.vertex)
        .find((edge) => edge !== drag?.edge)

      if (
        other !== undefined &&
        geometry.edges[other].length > geometry.edges[drag.edge].length * 1.2
      ) {
        drag.edge = other
        show(drag.edge, drag.vertex)
      }

      toggle('snap-x', snapped.snapX)
      toggle('snap-y', snapped.snapY)
      paint()
      describe(drag.vertex)
    }

    // Eases corners back to where they were drawn. Returns whether it runs on.
    const ease = (now: number) => {
      if (!tween) {
        return false
      }

      const progress = Math.min(1, (now - tween.start) / tween.duration)
      const eased = 1 - (1 - progress) ** 3

      for (const [index, vertex] of tween.vertices.entries()) {
        const from = tween.from[index]
        const to = tween.to[index]

        geometry.move(vertex, {
          x: from.x + (to.x - from.x) * eased,
          y: from.y + (to.y - from.y) * eased
        })
      }

      paint()

      if (progress < 1) {
        return true
      }

      tween = null
      settle()

      if (focused >= 0 && !pointer && !tidy) {
        describe(focused)
      }

      resume()

      return false
    }

    // Shows the step of the intro on the hero, for styles and screenshots.
    const stage = (next: IntroPhase | null) => {
      if (next === phase) {
        return
      }

      phase = next

      if (next) {
        section.setAttribute('data-intro', next)
      } else {
        section.removeAttribute('data-intro')
      }
    }

    // Shows the step of the tidy-up on the hero, like stage for the intro.
    const sweep = (next: CursorPhase | null) => {
      if (next === tidy) {
        return
      }

      tidy = next

      if (next) {
        section.setAttribute('data-tidy', next)
      } else {
        section.removeAttribute('data-tidy')
      }
    }

    // Marks the corner the cursor of the tidy-up is busy with (-1 for none):
    // the visitor can't take it meanwhile, every other corner stays theirs.
    const occupy = (vertex: number) => {
      if (vertex === busy) {
        return
      }

      corners[busy]?.toggleAttribute('data-busy', false)
      corners[busy]?.removeAttribute('aria-disabled')
      busy = vertex
      corners[vertex]?.toggleAttribute('data-busy', true)
      corners[vertex]?.setAttribute('aria-disabled', 'true')
    }

    // The visitor drags or nudges another corner while the tidy-up runs: the
    // guides and the readout are theirs meanwhile.
    const yields = () => drag !== null || wake !== 0

    // Shows the guides of a real drag for the corner the cursor holds, or
    // none.
    const guide = () => {
      if (carried >= 0) {
        toggle('drag', true)
        show(pickEdge(carried), carried)
        describe(carried)

        return
      }

      toggle('drag', false)
      toggle('snap-x', false)
      toggle('snap-y', false)
      hide()
      write('readout', 'x 0.0 y 0.0')
    }

    // Gives the guides back to the cursor of the tidy-up once the visitor
    // is done with them.
    const reclaim = () => {
      if (tidy && !yields()) {
        guide()
      }
    }

    // The cursor presses a corner or lets go of it (-1).
    const press = (vertex: number) => {
      if (vertex === carried) {
        return
      }

      corners[carried]?.toggleAttribute('data-held', false)
      carried = vertex
      corners[vertex]?.toggleAttribute('data-held', true)

      if (!yields()) {
        guide()
      }
    }

    // The tidy-up waits at the end of a move while the visitor holds another
    // corner, rests between arrow keys or lets one ease home.
    const holding = () => drag !== null || tween !== null || wake !== 0

    // One frame of the cursor of the intro or the tidy-up. Returns whether
    // it runs on.
    const play = (now: number) => {
      if (cursorStart < 0) {
        return false
      }

      if (now < cursorStart || paused >= 0) {
        return paused < 0
      }

      let elapsed = now - cursorStart
      let frame = getCursorFrame(elapsed, moves)

      // A corner the cursor is done with ends exactly home, even if a frame
      // was skipped, so the visitor can move it again. The tidy-up then waits
      // there while the visitor is busy (see holding) and goes on with the
      // corners out of place by then, the ones the visitor moved too.
      while (
        turn < moves.length &&
        (frame.move > turn || frame.phase === 'leave' || frame.phase === 'done')
      ) {
        const { vertex, to } = moves[turn]

        geometry.move(vertex, to)
        paint()

        if (!phase) {
          if (holding()) {
            paused = frame.since
            elapsed = paused
            frame = getCursorFrame(elapsed, moves)

            break
          }

          moves = [...moves.slice(0, turn + 1), ...getTidyMoves(strays(), to)]
        }

        turn++
        frame = getCursorFrame(elapsed, moves)
      }

      shown = elapsed

      if (frame.phase === 'done') {
        if (phase) {
          finish()
        } else {
          stop()
        }

        return false
      }

      const { vertex, to } = moves[frame.move]
      const { hand } = frame
      const home =
        frame.travel > 0 &&
        Math.hypot(hand.x - to.x, hand.y - to.y) <= 6 / box.scale

      if (phase) {
        stage(frame.phase)
      } else {
        sweep(paused >= 0 ? 'hold' : frame.phase)
        occupy(paused >= 0 || frame.phase === 'leave' ? -1 : vertex)
      }

      press(frame.held ? vertex : -1)

      // The corner only moves while the cursor holds it.
      if (frame.held) {
        geometry.move(vertex, home ? to : hand)
        paint()
      }

      if (carried >= 0 && !yields()) {
        toggle('snap-x', home)
        toggle('snap-y', home)
        describe(vertex)
      }

      const tip = toPixel(hand, owners[vertex])

      set('cursor', {
        transform: `translate(${(tip.x + frame.offset.x).toFixed(2)} ${(tip.y + frame.offset.y).toFixed(2)}) scale(${frame.scale.toFixed(3)})`,
        opacity: frame.opacity
      })

      return paused < 0
    }

    const tick = (now: number) => {
      let moving = false

      for (const [index, state] of shift.entries()) {
        state.current += (state.target - state.current) * 0.1

        if (Math.abs(state.target - state.current) > 0.01) {
          moving = true
        } else {
          state.current = state.target
        }

        state.x = rails[index].x * state.current
        state.y = rails[index].y * state.current
        shapes[index]?.style.setProperty(
          'transform',
          `translate(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px)`
        )
      }

      follow()
      moving = ease(now) || moving
      moving = play(now) || moving
      render()
      frame = moving ? requestAnimationFrame(tick) : 0
    }

    const start = () => {
      if (!frame) {
        frame = requestAnimationFrame(tick)
      }
    }

    const toLogo = (event: PointerEvent) => {
      const bounds = mark.getBoundingClientRect()

      return {
        x: ((event.clientX - bounds.left) / bounds.width) * LOGO.width,
        y: ((event.clientY - bounds.top) / bounds.height) * LOGO.height
      }
    }

    const move = (event: PointerEvent) => {
      if (phase) {
        waiting = event
        return
      }

      if (drag || tidy) {
        return
      }

      pointer = toLogo(event)
      write('readout', `x ${pointer.x.toFixed(1)} y ${pointer.y.toFixed(1)}`)
      show(
        getNearestEdge(geometry.edges, pointer),
        getNearestVertex(geometry.vertices, pointer)
      )

      if (reduced) {
        return
      }

      for (const [index, state] of shift.entries()) {
        const centre = centres[index]
        const projection =
          (pointer.x - centre.x) * rails[index].x +
          (pointer.y - centre.y) * rails[index].y

        // Shapes near the pointer move most, far ones stay on their lines.
        const distance = Math.hypot(pointer.x - centre.x, pointer.y - centre.y)
        const weight = Math.exp(-((distance / 360) ** 2))

        state.target = 7 * Math.tanh(projection / 240) * weight
      }

      start()
    }

    const leave = () => {
      pointer = null
      waiting = null

      if (phase) {
        return
      }

      if (drag || tidy) {
        return
      }

      hide()
      write('readout', 'x 0.0 y 0.0')

      for (const state of shift) {
        state.target = 0
      }

      start()
    }

    // Moves corners back to where they were drawn, all of them by default.
    const restore = (vertices = geometry.vertices.map((_, index) => index)) => {
      const moving = [
        ...new Set([...(tween?.vertices ?? []), ...vertices])
      ].filter((vertex) => geometry.isMoved(vertex))

      if (moving.length === 0) {
        return
      }

      if (reduced) {
        tween = null

        for (const vertex of moving) {
          geometry.move(vertex, geometry.getOrigin(vertex))
        }

        paint()
        render()
        settle()

        return
      }

      tween = {
        vertices: moving,
        from: moving.map((vertex) => ({ ...geometry.vertices[vertex] })),
        to: moving.map((vertex) => geometry.getOrigin(vertex)),
        start: performance.now(),
        duration: 480
      }
      start()
    }

    const grab = (event: PointerEvent, vertex: number) => {
      if (drag || event.button !== 0) {
        return
      }

      const corner = corners[vertex]
      const shape = owners[vertex]
      const offset = shift[shape]
      const point = toLogo(event)
      const current = geometry.vertices[vertex]

      corner?.setPointerCapture(event.pointerId)
      corner?.toggleAttribute('data-held', true)
      section.toggleAttribute('data-dragging', true)

      if (tween?.vertices.includes(vertex)) {
        tween = null
        settle()
      }

      drag = {
        pointerId: event.pointerId,
        vertex,
        edge: pickEdge(vertex),
        start: { ...current },
        grab: {
          x: point.x - current.x - offset.x,
          y: point.y - current.y - offset.y
        },
        pointer: point
      }

      // The shapes stop sliding while a corner is held.
      for (const state of shift) {
        state.target = 0
      }

      show(drag.edge, vertex)
      toggle('drag', true)
      describe(vertex)
      start()
    }

    const pull = (event: PointerEvent) => {
      if (drag?.pointerId !== event.pointerId) {
        return
      }

      drag.pointer = toLogo(event)
      start()
    }

    const release = () => {
      if (!drag) {
        return
      }

      const { pointerId, vertex } = drag
      const corner = corners[vertex]

      drag = null

      if (corner?.hasPointerCapture(pointerId)) {
        corner.releasePointerCapture(pointerId)
      }

      corner?.toggleAttribute('data-held', false)
      section.toggleAttribute('data-dragging', false)
      toggle('drag', false)
      toggle('snap-x', false)
      toggle('snap-y', false)
      quiet = performance.now() + 4000
      settle()
      arm()
      reclaim()
      resume()
    }

    const cancel = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !drag) {
        return
      }

      event.preventDefault()
      geometry.move(drag.vertex, drag.start)
      paint()
      render()
      describe(drag.vertex)
      release()
    }

    const nudge = (event: KeyboardEvent, vertex: number) => {
      const directions: Record<string, LogoPoint> = {
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 }
      }
      const direction = directions[event.key]

      if (!direction || drag) {
        return
      }

      event.preventDefault()

      const distance = event.shiftKey ? 10 : 1
      const current = geometry.vertices[vertex]

      if (tween?.vertices.includes(vertex)) {
        tween = null
      }

      geometry.move(
        vertex,
        clamp(
          {
            x: current.x + direction.x * distance,
            y: current.y + direction.y * distance
          },
          owners[vertex]
        )
      )
      paint()

      // Arrow keys repeat: while the tidy-up runs, the guides are the
      // visitor's until they rest, without the drag of the cursor.
      if (tidy) {
        window.clearTimeout(wake)
        wake = window.setTimeout(() => {
          wake = 0
          reclaim()
          resume()
        }, MOTION.tidy.wake)
        toggle('drag', false)
        toggle('snap-x', false)
        toggle('snap-y', false)
      }

      show(pickEdge(vertex), vertex)
      render()
      describe(vertex)
      settle()
    }

    const focus = (vertex: number) => {
      // Corners can't be focused while the intro runs.
      if (phase) {
        corners[vertex]?.blur()
        return
      }

      focused = vertex

      // The cursor of the tidy-up keeps its guides.
      if (!drag && !tidy) {
        show(pickEdge(vertex), vertex)
        describe(vertex)
      }
    }

    const blur = () => {
      focused = -1
      quiet = performance.now() + 4000

      if (!drag && !pointer && !tidy) {
        hide()
        write('readout', 'x 0.0 y 0.0')
      }
    }

    const radius = () => {
      for (const corner of corners) {
        corner
          ?.querySelector('circle')
          ?.setAttribute('r', ((coarse ? 22 : 12) / box.scale).toFixed(2))
      }
    }

    measure()
    renderRest()
    radius()

    const observer = new ResizeObserver(() => {
      measure()
      renderRest()
      radius()
      render()
    })

    observer.observe(section)

    const timers: number[] = []
    let step = 0
    // The tour pauses while a corner is held or focused, and for a moment
    // after.
    const isBusy = () =>
      drag !== null ||
      focused >= 0 ||
      tidy !== null ||
      performance.now() < quiet
    const tour = () => {
      if (isBusy()) {
        return
      }

      const item = LOGO.tour[step % LOGO.tour.length]
      const edge = geometry.edges[item.edge]

      show(item.edge, item.vertex)
      write(
        'readout',
        edge.angle < 1
          ? `Edge ${edge.length.toFixed(1)}`
          : `Edge ${edge.length.toFixed(1)} · ${edge.angle.toFixed(1)}°`
      )
      step++
    }

    // Starts the touch tour once the drawing is in and the intro is over.
    const begin = () => {
      if (hover || toured || phase || !section.hasAttribute('data-ready')) {
        return
      }

      toured = true
      tour()

      if (reduced) {
        return
      }

      timers.push(
        window.setInterval(() => {
          if (isBusy()) {
            return
          }

          hide()
          timers.push(window.setTimeout(tour, 360))
        }, 3600)
      )
    }

    timers.push(
      window.setTimeout(
        () => {
          section.toggleAttribute('data-ready', true)
          begin()
        },
        reduced ? 0 : 2100
      )
    )

    // Ends the intro, or skips it at any step: the corner goes home and the
    // hero is ready for the visitor.
    const finish = () => {
      if (!phase) {
        return
      }

      const { vertex } = LOGO.intro

      cursorStart = -1
      stage(null)
      press(-1)
      set('cursor', { opacity: 0 })
      geometry.move(vertex, geometry.getOrigin(vertex))
      paint()
      render()
      settle()

      if (focused >= 0) {
        describe(focused)
      }

      if (waiting) {
        move(waiting)
        waiting = null
      }

      timers.push(window.setTimeout(begin, 600))
    }

    // The corners out of place, on their way home.
    const strays = () =>
      geometry.vertices
        .map((_, vertex) => vertex)
        .filter((vertex) => geometry.isMoved(vertex))
        .map((vertex) => ({
          vertex,
          from: { ...geometry.vertices[vertex] },
          to: geometry.getOrigin(vertex)
        }))

    // Tidies up a deformed logo with the cursor, once the hero has been left
    // alone: not with reduced motion, during the intro, a drag or a reset,
    // or while the hero can't be seen.
    const tidyUp = () => {
      idle = 0

      if (
        reduced ||
        phase ||
        cursorStart >= 0 ||
        drag ||
        tween ||
        !visible ||
        document.hidden ||
        !geometry.isDeformed()
      ) {
        return
      }

      moves = getTidyMoves(strays())
      shown = 0
      paused = -1
      turn = 0

      // The shapes stop sliding, as when a corner is held.
      for (const state of shift) {
        state.target = 0
      }

      hide()
      sweep('approach')
      cursorStart = performance.now()
      start()
    }

    // Ends the tidy-up, or stops it for the reset button: the cursor goes
    // and every corner stays where it is.
    const stop = () => {
      if (!tidy) {
        return
      }

      cursorStart = -1
      paused = -1
      occupy(-1)
      sweep(null)
      press(-1)
      set('cursor', { opacity: 0 })
      paint()
      render()
      settle()

      if (focused >= 0 && !drag) {
        describe(focused)
      }
    }

    // Holds the tidy-up where it is while the hero can't be seen.
    const pause = () => {
      if (!tidy || paused >= 0) {
        return
      }

      paused = shown
    }

    // Goes on with the tidy-up once the hero can be seen, right away when it
    // waited for the visitor. If they are still busy, it waits on at the end
    // of its move (see play).
    const resume = () => {
      if (paused < 0 || !visible || document.hidden) {
        return
      }

      cursorStart = performance.now() - paused
      paused = -1
      start()
    }

    // Waits for the hero to be left alone before it tidies up.
    const arm = () => {
      window.clearTimeout(idle)
      idle = reduced ? 0 : window.setTimeout(tidyUp, MOTION.tidy.delay)
    }

    // Only moving a corner starts the wait over: grabbing, nudging or
    // resetting one. Hovering, focusing or other keys leave it alone. A
    // tidy-up that runs meanwhile goes on and waits for the visitor at the
    // end of its move, see play.
    const keys = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'])
    const stir = (event: Event) => {
      const target = event.target

      if (
        !(target instanceof Element) ||
        !corners.some((corner) => corner?.contains(target))
      ) {
        return
      }

      if (event instanceof KeyboardEvent && !keys.has(event.key)) {
        return
      }

      arm()
    }

    // The tidy-up holds when the hero goes out of sight and goes on once it
    // is back, or the wait starts over.
    const look = () => {
      if (visible && !document.hidden) {
        arm()
        resume()

        return
      }

      pause()
      window.clearTimeout(idle)
      idle = 0
    }

    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      look()
    })

    sight.observe(section)

    // The intro always plays to the end: nothing in the hero can be
    // grabbed, nudged or focused until it is over. Neither can the corner
    // the tidy-up is busy with.
    const block = (event: Event) => {
      const target = event.target
      const taken =
        busy >= 0 &&
        target instanceof Node &&
        corners[busy]?.contains(target) === true &&
        (!(event instanceof KeyboardEvent) || keys.has(event.key))

      if (!phase && !taken) {
        return
      }

      event.preventDefault()
      event.stopImmediatePropagation()
    }

    if (reduced) {
      finish()
    } else {
      // The cursor comes once the shapes are filled.
      const reveal = fills.flatMap((fill) => fill?.getAnimations() ?? [])

      section.setAttribute('data-intro', 'reveal')
      void Promise.allSettled(
        reveal.map((animation) => animation.finished)
      ).then(() => {
        if (disposed || phase !== 'reveal') {
          return
        }

        stage('rest')
        moves = [
          {
            vertex: LOGO.intro.vertex,
            from: LOGO.intro.from,
            to: geometry.getOrigin(LOGO.intro.vertex),
            duration: MOTION.cursor.drag,
            shift: 0
          }
        ]
        cursorStart = performance.now() + 200
        start()
      })
    }

    const stirs = ['pointerdown', 'keydown', 'dblclick']

    if (hover) {
      section.addEventListener('pointermove', move)
      section.addEventListener('pointerleave', leave)
    }

    const reset = section.querySelector<HTMLButtonElement>(
      '[data-part="reset"]'
    )
    const onReset = () => {
      stop()
      restore()
      arm()
    }
    // Stops the page from scrolling when a corner is touched.
    const hold = (event: TouchEvent) => {
      event.preventDefault()
    }
    const handlers = corners.map((_, vertex) => ({
      pointerdown: (event: PointerEvent) => {
        grab(event, vertex)
      },
      dblclick: () => {
        restore([vertex])
      },
      keydown: (event: KeyboardEvent) => {
        nudge(event, vertex)
      },
      focus: () => {
        focus(vertex)
      }
    }))

    for (const [vertex, corner] of corners.entries()) {
      const handler = handlers[vertex]

      corner?.addEventListener('pointerdown', handler.pointerdown)
      corner?.addEventListener('dblclick', handler.dblclick)
      corner?.addEventListener('keydown', handler.keydown)
      corner?.addEventListener('focus', handler.focus)
      corner?.addEventListener('blur', blur)
      corner?.addEventListener('lostpointercapture', release)
      corner?.addEventListener('touchstart', hold, { passive: false })
    }

    section.addEventListener('pointerdown', block, { capture: true })
    section.addEventListener('dblclick', block, { capture: true })
    section.addEventListener('keydown', block, { capture: true })

    for (const type of stirs) {
      section.addEventListener(type, stir, { capture: true })
    }

    document.addEventListener('visibilitychange', look)
    section.addEventListener('pointermove', pull)
    section.addEventListener('pointerup', release)
    section.addEventListener('pointercancel', release)
    window.addEventListener('keydown', cancel)
    reset?.addEventListener('click', onReset)

    return () => {
      disposed = true
      observer.disconnect()
      sight.disconnect()
      cancelAnimationFrame(frame)
      window.clearTimeout(idle)
      window.clearTimeout(wake)
      occupy(-1)

      for (const timer of timers) {
        window.clearTimeout(timer)
        window.clearInterval(timer)
      }

      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', leave)

      for (const [vertex, corner] of corners.entries()) {
        const handler = handlers[vertex]

        corner?.removeEventListener('pointerdown', handler.pointerdown)
        corner?.removeEventListener('dblclick', handler.dblclick)
        corner?.removeEventListener('keydown', handler.keydown)
        corner?.removeEventListener('focus', handler.focus)
        corner?.removeEventListener('blur', blur)
        corner?.removeEventListener('lostpointercapture', release)
        corner?.removeEventListener('touchstart', hold)
      }

      section.removeEventListener('pointerdown', block, { capture: true })
      section.removeEventListener('dblclick', block, { capture: true })
      section.removeEventListener('keydown', block, { capture: true })

      for (const type of stirs) {
        section.removeEventListener(type, stir, { capture: true })
      }

      document.removeEventListener('visibilitychange', look)
      section.removeEventListener('pointermove', pull)
      section.removeEventListener('pointerup', release)
      section.removeEventListener('pointercancel', release)
      window.removeEventListener('keydown', cancel)
      reset?.removeEventListener('click', onReset)
    }
  }, [sectionRef, markRef])
}
