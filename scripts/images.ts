// Renders the social images and icons from the HTML templates in social/
// with playwright: public/og.png, public/og/<slug>.png, the apple touch icon,
// the manifest icons and favicon.ico. Run: pnpm images
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { runnerImport } from 'vite'
import type LogoGeometry from '../src/classes/brand/LogoGeometry.ts'
import SOCIAL from '../src/constants/admin/SOCIAL.ts'
import type APPS from '../src/constants/APPS.ts'
import BRAND from '../src/constants/BRAND.ts'
import LOGO from '../src/constants/LOGO.ts'
import PROJECTS from '../src/constants/PROJECTS.ts'
import type LogoPoint from '../src/interfaces/brand/LogoPoint.ts'
import type getGridLines from '../src/methods/brand/getGridLines.ts'

interface Job {
  template: string
  out: string
  width: number
  height: number
  // Device pixel ratio of the screenshot, 1 by default.
  scale?: number
  values: Record<string, string>
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const social = join(root, 'social')
const publicDirectory = join(root, 'public')
const source = join(root, 'src')
// The brand code imports through the @ alias, so it loads through vite.
const options = {
  configFile: false as const,
  logLevel: 'silent' as const,
  resolve: { alias: { '@': source } }
}
const [{ module: geometry }, { module: grid }, { module: apps }] =
  await Promise.all([
    runnerImport<{ default: typeof LogoGeometry }>(
      join(source, 'classes/brand/LogoGeometry.ts'),
      options
    ),
    runnerImport<{ default: typeof getGridLines }>(
      join(source, 'methods/brand/getGridLines.ts'),
      options
    ),
    runnerImport<{ default: typeof APPS }>(
      join(source, 'constants/APPS.ts'),
      options
    )
  ])
const logo = `<svg class="mark" viewBox="${LOGO.viewBox}"><path d="${LOGO.first}" /><path d="${LOGO.second}" /><path d="${LOGO.flag}" /></svg>`

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

interface Construction {
  shape: LogoGeometry
  // Top left corner of the mark and its scale, in pixels of the image.
  x: number
  y: number
  scale: number
  width: number
  height: number
  // Soft holes in the construction lines, in pixels of the image.
  holes: Hole[]
}

interface Hole {
  x: number
  y: number
  width: number
  height: number
}

// The backdrop of the social images in the dark theme: the grid over the
// whole image and the construction lines of the mark running off every edge.
// The grid fades out towards the text on the left, the lines a bit later.
// Returns the definitions (with the masks #lines and #grid) and both layers.
function createConstruction(construction: Construction) {
  const { shape, x, y, scale, width, height, holes } = construction
  const step = LOGO.grid
  const transform = `transform="translate(${x} ${y}) scale(${scale})" stroke="currentColor" stroke-width="1"`
  // The grid covers the whole image, in logo units.
  const area = {
    left: Math.floor(-x / scale / step) * step,
    top: Math.floor(-y / scale / step) * step,
    right: Math.ceil((width - x) / scale / step) * step,
    bottom: Math.ceil((height - y) / scale / step) * step
  }
  // The construction lines, extended by 700 logo units at both ends so they
  // run off every edge of the image.
  const lines = shape
    .getLines()
    .map((line) => {
      const x1 = Number(line.x1)
      const y1 = Number(line.y1)
      const x2 = Number(line.x2)
      const y2 = Number(line.y2)
      const dx = x2 - x1
      const dy = y2 - y1
      const extension = 700 / (Math.hypot(dx, dy) || 1)

      return `<line x1="${x1 - dx * extension}" y1="${y1 - dy * extension}" x2="${x2 + dx * extension}" y2="${y2 + dy * extension}" opacity="${(line.primary ? 0.25 : 0.12) * 1.15}" />`
    })
    .join('')
  const rects = holes
    .map(
      (hole) =>
        `<rect x="${hole.x}" y="${hole.y}" width="${hole.width}" height="${hole.height}" />`
    )
    .join('')

  return {
    defs: `<filter id="soften" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="5" />
    </filter>
    <linearGradient id="lines-fade" gradientUnits="userSpaceOnUse" x1="380" y1="0" x2="760" y2="0">
      <stop offset="0" stop-color="#000" />
      <stop offset="1" stop-color="#fff" />
    </linearGradient>
    <linearGradient id="grid-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="420" y2="0">
      <stop offset="0" stop-color="#000" />
      <stop offset="0.3" stop-color="#aaa" />
      <stop offset="1" stop-color="#fff" />
    </linearGradient>
    <radialGradient id="grid-glow" gradientUnits="userSpaceOnUse" cx="560" cy="300" r="1500">
      <stop offset="0" stop-color="#fff" />
      <stop offset="1" stop-color="#fff" stop-opacity="0.25" />
    </radialGradient>
    <mask id="lines" maskUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}">
      <rect width="${width}" height="${height}" fill="url(#lines-fade)" />
      <g filter="url(#soften)" fill="#000">${rects}</g>
    </mask>
    <mask id="grid" maskUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}">
      <rect width="${width}" height="${height}" fill="url(#grid-fade)" />
    </mask>
    <mask id="grid-area" maskUnits="userSpaceOnUse" x="${area.left}" y="${area.top}" width="${area.right - area.left}" height="${area.bottom - area.top}" style="mask-type: alpha">
      <rect x="${area.left}" y="${area.top}" width="${area.right - area.left}" height="${area.bottom - area.top}" fill="url(#grid-glow)" />
    </mask>`,
    grid: `<g mask="url(#grid)">
    <g ${transform}>
      <g mask="url(#grid-area)"><path d="${grid.default(area)}" fill="none" opacity="0.09" /></g>
    </g>
  </g>`,
    lines: `<g mask="url(#lines)">
    <g ${transform}><g>${lines}</g></g>
  </g>`
  }
}

// The main social image as a figure of the home hero in the dark theme: the
// mark on its grid with the tip of the flag dragged to a new corner, the
// cursor on it and its coordinates.
function createFigure(width: number, height: number) {
  const foreground = BRAND.sand
  const background = BRAND.night
  const mix = (amount: number) =>
    `color-mix(in srgb, ${foreground} ${amount}%, ${background})`
  const shape = new geometry.default()
  // The tip of the flag, dragged down and to the right, where the home hero
  // starts its intro.
  const corner = LOGO.intro.vertex
  const target = LOGO.intro.from
  const origin = { ...shape.vertices[corner] }
  const x = 604
  const y = 232
  const scale = 528 / LOGO.width
  const toImage = (point: LogoPoint) => ({
    x: x + point.x * scale,
    y: y + point.y * scale
  })

  shape.move(corner, target)

  const from = toImage(origin)
  const to = toImage(target)
  const transform = `transform="translate(${x} ${y}) scale(${scale})" stroke="currentColor" stroke-width="1"`
  // Soft holes in the lines behind the figure label, the coordinates and the
  // cursor.
  const construction = createConstruction({
    shape,
    x,
    y,
    scale,
    width,
    height,
    holes: [
      { x: 1010, y: 28, width: 150, height: 40 },
      { x: to.x - 140, y: to.y + 9, width: 126, height: 24 },
      { x: to.x + 6, y: to.y + 6, width: 20, height: 30 }
    ]
  })
  const paths = shape.shapes
    .map((_, index) => shape.getPath(index))
    .map(
      (path) =>
        `<path d="${path}" fill="none" opacity="0.6" /><path d="${path}" fill="currentColor" stroke="none" />`
    )
    .join('')
  const corners = shape.vertices
    .map((point) => {
      const cx = Math.round(x + point.x * scale)
      const cy = Math.round(y + point.y * scale)

      return `<rect x="${cx - 3.5}" y="${cy - 3.5}" width="7" height="7" />`
    })
    .join('')
  const crosshair = `stroke="${foreground}" stroke-dasharray="1 3" opacity="0.45" shape-rendering="crispEdges"`

  return `<svg class="drawing" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    ${construction.defs}
  </defs>
  ${construction.grid}
  ${construction.lines}
  <line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" stroke="${mix(62)}" stroke-dasharray="2 4" opacity="0.9" />
  <rect x="${from.x - 4.5}" y="${from.y - 4.5}" width="9" height="9" fill="none" stroke="${mix(42)}" shape-rendering="crispEdges" />
  <g ${transform}>${paths}</g>
  <g fill="${background}" stroke="${mix(50)}" stroke-width="1" shape-rendering="crispEdges">${corners}</g>
  <g mask="url(#lines)">
    <g transform="translate(${to.x} ${to.y})">
      <line x1="-4000" x2="4000" ${crosshair} />
      <line y1="-4000" y2="4000" ${crosshair} />
    </g>
  </g>
  <g transform="translate(${to.x} ${to.y})">
    <rect x="-5.5" y="-5.5" width="11" height="11" fill="${background}" stroke="${foreground}" shape-rendering="crispEdges" />
    <text class="note" x="-14" y="20" text-anchor="end" dominant-baseline="central">${target.x.toFixed(1)}, ${target.y.toFixed(1)}</text>
  </g>
  <path transform="translate(${to.x + 7} ${to.y + 7})" d="M0 0L0 22L6 16.5L10.2 25.5L14 23.8L9.8 15L17 15Z" fill="${foreground}" stroke="${background}" stroke-width="1.5" stroke-linejoin="miter" />
</svg>`
}

// A project as a figure on the same backdrop as the main social image: the
// construction lines of the mark (without the mark) and the cover screenshot
// in a hairline frame whose top left corner sits on the top left corner of
// the mark, with the corners of the mark marked along its top edge.
function createFrame(
  meta: string,
  frameHeight: number,
  width: number,
  height: number
) {
  const foreground = BRAND.sand
  const background = BRAND.night
  const mix = (amount: number) =>
    `color-mix(in srgb, ${foreground} ${amount}%, ${background})`
  const shape = new geometry.default()
  const x = 604
  const y = 232
  const scale = 528 / LOGO.width
  const frame = {
    x,
    y,
    width: 700,
    height: frameHeight
  }
  const construction = createConstruction({
    shape,
    x,
    y,
    scale,
    width,
    height,
    holes: [
      { x: 1010, y: 28, width: 150, height: 40 },
      { x: x - 8, y: y - 40, width: meta.length * 9.2 + 16, height: 28 }
    ]
  })
  // The corners of the mark on the top edge of the frame.
  const corners = shape.vertices
    .filter((point) => point.y === 0)
    .map((point) => {
      const cx = Math.round(x + point.x * scale)

      return `<rect x="${cx - 3.5}" y="${y - 3.5}" width="7" height="7" />`
    })
    .join('')

  return {
    backdrop: `<svg class="drawing" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    ${construction.defs}
  </defs>
  ${construction.grid}
  ${construction.lines}
</svg>`,
    frame,
    overlay: `<svg class="drawing" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect x="${frame.x - 0.5}" y="${frame.y - 0.5}" width="${frame.width + 1}" height="${frame.height + 1}" fill="none" stroke="${mix(42)}" shape-rendering="crispEdges" />
  <g fill="${background}" stroke="${mix(50)}" stroke-width="1" shape-rendering="crispEdges">${corners}</g>
  <text class="note" x="${x}" y="${y - 22}" dominant-baseline="central">${escapeHtml(meta)}</text>
</svg>`
  }
}

// Purpose-made sample figures, not screenshots of private admin data.
function createAdminPreview(id: string) {
  const ink = BRAND.sand
  const muted = `color-mix(in srgb, ${ink} 55%, ${BRAND.night})`
  const line = `color-mix(in srgb, ${ink} 20%, ${BRAND.night})`
  const text = (x: number, y: number, label: string, size = 18) =>
    `<text x="${x}" y="${y}" fill="${ink}" font-size="${size}">${escapeHtml(label)}</text>`
  let content = ''

  if (id === 'worktime') {
    content = `${text(32, 45, 'Diese Woche')}
      ${text(32, 142, '28:45', 76)}
      <g fill="${muted}">${[62, 112, 86, 144, 103].map((height, index) => `<rect x="${32 + index * 126}" y="${338 - height}" width="90" height="${height}" />`).join('')}</g>
      <path d="M32 338H668" stroke="${line}" />
      ${['Mo', 'Di', 'Mi', 'Do', 'Fr'].map((day, index) => text(32 + index * 126, 370, day)).join('')}`
  } else if (id === 'pushups') {
    content = `${text(32, 45, 'Tag 15')}
      ${text(32, 152, '64', 96)}${text(170, 150, '/ 64', 36)}
      <path d="m480 110 23 23 42-48" fill="none" stroke="${ink}" stroke-width="3" />
      <path d="M32 203H668" stroke="${line}" />
      ${text(32, 251, 'Jeden Tag einen mehr.')}
      ${Array.from({ length: 15 }, (_, index) => {
        const x = 32 + index * 43
        return `<rect x="${x}" y="294" width="33" height="40" fill="${index === 14 ? ink : muted}" /><path d="m${x + 9} 314 5 5 10-12" fill="none" stroke="${BRAND.night}" stroke-width="2" />`
      }).join('')}`
  } else if (id === 'invoices') {
    content = `${text(32, 45, 'Rechnung 2027-001')}
      ${text(32, 142, '1’950.00', 76)}
      <path d="M32 190H668" stroke="${line}" />
      ${[
        ['Gestaltung', '1’200.00'],
        ['Umsetzung', '750.00']
      ]
        .map(
          ([label, amount], index) =>
            `${text(32, 240 + index * 52, label)}${text(330, 240 + index * 52, amount)}`
        )
        .join('')}
      <g fill="none" stroke="${ink}" stroke-width="3"><rect x="508" y="230" width="160" height="160" /><path d="M570 310h36M588 292v36" stroke-width="10" /></g>`
  } else if (id === 'clients') {
    content = `${text(32, 45, 'Kunden & Projekte')}
      ${[
        ['Muster AG', '8001 Zürich', 'Website'],
        ['Beispiel GmbH', '9200 Gossau', 'Onlineshop']
      ]
        .map(([name, city, project], index) => {
          const y = 112 + index * 156
          return `${text(32, y, name, 30)}${text(480, y, city)}<path d="M32 ${y + 28}H668M32 ${y + 86}H668" stroke="${line}" /><rect x="32" y="${y + 49}" width="16" height="16" fill="${muted}" />${text(64, y + 63, project)}`
        })
        .join('')}`
  } else if (id === 'users') {
    content = `${text(32, 45, 'Accounts')}
      ${text(32, 135, 'App access', 52)}
      ${apps.default.items
        .map((app, index) => {
          const y = 194 + index * 52
          return `<path d="M32 ${y - 30}H668" stroke="${line}" />${text(32, y + 7, app.name, 24)}<path d="m610 ${y} 7 7 14-17" fill="none" stroke="${ink}" stroke-width="2" />`
        })
        .join('')}`
  } else {
    content = `${text(32, 45, 'Your apps')}
      ${text(32, 124, 'A place for your tools.', 44)}
      ${apps.default.items
        .map((app, index) => {
          const x = 32 + index * 129
          return `<rect x="${x}" y="174" width="120" height="192" fill="none" stroke="${line}" />${text(x + 12, 209, `Fig. ${index + 1}`, 14)}${text(x + 12, 273, ['28:45', '64 / 64', '1’950.00', 'AG', 'Aa'][index] ?? app.name, 22)}${text(x + 12, 339, app.name)}`
        })
        .join('')}`
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="438" viewBox="0 0 700 438" style="display:block;background:${BRAND.night};font-family:Geist,sans-serif;font-variant-numeric:tabular-nums">${content}</svg>`
}

function createIco(images: Buffer[], sizes: number[]) {
  const header = Buffer.alloc(6 + images.length * 16)
  let offset = header.length

  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)

  for (const [index, image] of images.entries()) {
    const entry = 6 + index * 16
    const size = sizes[index]

    header.writeUInt8(size >= 256 ? 0 : size, entry)
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1)
    header.writeUInt16LE(1, entry + 4)
    header.writeUInt16LE(32, entry + 6)
    header.writeUInt32LE(image.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += image.length
  }

  return Buffer.concat([header, ...images])
}

const brand = {
  BG: BRAND.paper,
  FG: BRAND.ink,
  LOGO: logo
}
const icons = [16, 32, 48, 180, 192, 512]
const jobs: Job[] = [
  {
    template: 'og.html',
    out: join(publicDirectory, 'og.png'),
    width: 1200,
    height: 630,
    values: {
      BG: BRAND.night,
      FG: BRAND.sand,
      DRAWING: createFigure(1200, 630)
    }
  },
  // The same figure at twice the resolution for the README.
  {
    template: 'og.html',
    out: join(root, 'docs', 'readme.png'),
    width: 1200,
    height: 630,
    scale: 2,
    values: {
      BG: BRAND.night,
      FG: BRAND.sand,
      DRAWING: createFigure(1200, 630)
    }
  },
  ...icons.map((size) => ({
    template: 'icon.html',
    out: join(root, '.icons', `icon-${size}.png`),
    width: size,
    height: size,
    values: brand
  })),
  ...PROJECTS.items
    .filter((project) => project.images.cover && project.images.social)
    .map((project, index) => {
      const cover = project.images.cover
      const figure = createFrame(
        `${project.year} · ${project.kind}`,
        cover ? Math.round((700 * cover.height) / cover.width) : 438,
        1200,
        630
      )

      return {
        template: 'project.html',
        out: join(publicDirectory, project.images.social ?? ''),
        width: 1200,
        height: 630,
        values: {
          BG: BRAND.night,
          FG: BRAND.sand,
          LOGO: logo,
          DRAWING: figure.backdrop,
          OVERLAY: figure.overlay,
          SHOT_X: String(figure.frame.x),
          SHOT_Y: String(figure.frame.y),
          SHOT_W: String(figure.frame.width),
          NAME: escapeHtml(project.name),
          // Long names get a smaller size so they fit the text column.
          NAME_SIZE: String(project.name.length > 11 ? 68 : 88),
          SUMMARY: escapeHtml(project.summary),
          // Long summaries get a smaller size so they stay at three lines.
          SUMMARY_SIZE: String(project.summary.length > 100 ? 22 : 24),
          FIGURE: String(index + 1),
          LABEL: `Project, ${escapeHtml(project.slug)}`,
          CONTENT: `<img src="${join(publicDirectory, cover?.src ?? '')}" />`
        }
      }
    }),
  ...[
    { id: 'admin', name: SOCIAL.name, summary: SOCIAL.summary, to: '/admin' },
    ...apps.default.items
  ].map((app, index) => {
    const figure = createFrame(
      app.id === 'admin' ? 'Your apps' : `Admin / ${app.name}`,
      438,
      1200,
      630
    )

    return {
      template: 'project.html',
      out: join(
        publicDirectory,
        app.id === 'admin' ? SOCIAL.image : `/og/admin/${app.id}.png`
      ),
      width: 1200,
      height: 630,
      values: {
        BG: BRAND.night,
        FG: BRAND.sand,
        LOGO: logo,
        DRAWING: figure.backdrop,
        OVERLAY: figure.overlay,
        SHOT_X: String(figure.frame.x),
        SHOT_Y: String(figure.frame.y),
        SHOT_W: String(figure.frame.width),
        NAME: escapeHtml(app.name),
        NAME_SIZE: '88',
        SUMMARY: escapeHtml(app.summary),
        SUMMARY_SIZE: String(app.summary.length > 100 ? 22 : 24),
        FIGURE: String(index + 1),
        LABEL: escapeHtml(app.to),
        CONTENT: createAdminPreview(app.id)
      }
    }
  })
]

const browser = await chromium.launch()

try {
  for (const job of jobs) {
    const base = readFileSync(join(social, 'base.html'), 'utf8')
    let html = readFileSync(join(social, job.template), 'utf8').replace(
      '{{BASE}}',
      base
    )
    const values: Record<string, string> = {
      ...job.values,
      W: String(job.width),
      H: String(job.height)
    }

    for (const [key, value] of Object.entries(values)) {
      html = html.replaceAll(`{{${key}}}`, value)
    }

    const file = join(social, `.render-${job.template}`)

    writeFileSync(file, html)

    const page = await browser.newPage({
      viewport: { width: job.width, height: job.height },
      deviceScaleFactor: job.scale ?? 1
    })

    await page.goto(`file://${file}`)
    await page.waitForLoadState('networkidle')
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    mkdirSync(dirname(job.out), { recursive: true })
    await page.screenshot({ path: job.out })
    await page.close()
    rmSync(file)
    console.log(`wrote ${job.out.replace(`${root}/`, '')}`)
  }
} finally {
  await browser.close()
}

const iconDirectory = join(root, '.icons')
const read = (size: number) =>
  readFileSync(join(iconDirectory, `icon-${size}.png`))

writeFileSync(join(publicDirectory, 'apple-touch-icon.png'), read(180))
writeFileSync(join(publicDirectory, 'icon-192.png'), read(192))
writeFileSync(join(publicDirectory, 'icon-512.png'), read(512))
writeFileSync(
  join(publicDirectory, 'favicon.ico'),
  createIco([read(16), read(32), read(48)], [16, 32, 48])
)
rmSync(iconDirectory, { recursive: true, force: true })
console.log(
  'wrote apple-touch-icon.png, icon-192.png, icon-512.png, favicon.ico'
)
