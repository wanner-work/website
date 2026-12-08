// Renders the social images and icons from the HTML templates in social/
// with playwright: public/og.png, public/og/<slug>.png, the apple touch icon,
// the manifest icons and favicon.ico. Run: pnpm images
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { runnerImport } from 'vite'
import BRAND from '../src/constants/BRAND.ts'
import LOGO from '../src/constants/LOGO.ts'
import PROJECTS from '../src/constants/PROJECTS.ts'
import type ConstructionLine from '../src/interfaces/brand/ConstructionLine.ts'

interface Placement {
  // Top left corner of the mark and its scale, in pixels of the image.
  x: number
  y: number
  scale: number
  width: number
  height: number
  // Opacity of the whole drawing and whether to draw the mark and its corners.
  opacity: number
  grid: boolean
  mark: boolean
  // Distance of the y 0 and y 480 labels from the left edge, 0 for none.
  inset: number
}

interface Job {
  template: string
  out: string
  width: number
  height: number
  values: Record<string, string>
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const social = join(root, 'social')
const publicDirectory = join(root, 'public')
const source = join(root, 'src')
// The brand methods import through the @ alias, so they load through vite.
const options = {
  configFile: false as const,
  logLevel: 'silent' as const,
  resolve: { alias: { '@': source } }
}
const [{ module: constructionLines }, { module: gridLines }] =
  await Promise.all([
    runnerImport<{ default: () => ConstructionLine[] }>(
      join(source, 'methods/brand/getConstructionLines.ts'),
      options
    ),
    runnerImport<{ default: () => string }>(
      join(source, 'methods/brand/getGridLines.ts'),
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

// The construction drawing of the home hero (HeroDrawing) in its final state,
// as an SVG the size of the image: the faded grid, the extended edges of the
// mark, the mark itself and the hollow squares on its corners.
function createDrawing(placement: Placement) {
  const { x, y, scale, width, height, opacity, grid, mark, inset } = placement
  const { left, top, right, bottom } = LOGO.reach
  const faint = `color-mix(in srgb, ${BRAND.ink} 42%, ${BRAND.paper})`
  const lines = constructionLines
    .default()
    .map(
      (line) =>
        `<line x1="${line.x1}" y1="${line.y1}" x2="${line.x2}" y2="${line.y2}" opacity="${line.primary ? 0.25 : 0.12}" />`
    )
    .join('')
  const paths = [LOGO.first, LOGO.second, LOGO.flag]
    .map(
      (path) =>
        `<path d="${path}" fill="none" opacity="0.6" /><path d="${path}" fill="currentColor" stroke="none" />`
    )
    .join('')
  const corners = LOGO.shapes
    .flatMap((shape) => shape.points)
    .map((point) => {
      const cx = Math.round(x + point.x * scale)
      const cy = Math.round(y + point.y * scale)

      return `<rect x="${cx - 3.5}" y="${cy - 3.5}" width="7" height="7" />`
    })
    .join('')

  return `<svg class="drawing" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" opacity="${opacity}">
  <defs>
    <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="400" cy="240" r="820">
      <stop offset="0" stop-color="#000" />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <mask id="grid" maskUnits="userSpaceOnUse" x="${left}" y="${top}" width="${right - left}" height="${bottom - top}" style="mask-type: alpha">
      <rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}" fill="url(#fade)" />
    </mask>
  </defs>
  <g transform="translate(${x} ${y}) scale(${scale})" stroke="currentColor" stroke-width="1">
    ${grid ? `<g mask="url(#grid)"><path d="${gridLines.default()}" fill="none" opacity="0.07" /></g>` : ''}
    <g>${lines}</g>
    ${mark ? paths : ''}
  </g>
  ${inset ? `<g class="note"><text x="${inset}" y="${y - 7}">y 0</text><text x="${inset}" y="${y + LOGO.height * scale - 7}">y ${LOGO.height}</text></g>` : ''}
  ${mark ? `<g fill="${BRAND.paper}" stroke="${faint}" stroke-width="1" shape-rendering="crispEdges">${corners}</g>` : ''}
</svg>`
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
const markWidth = 520
const markHeight = (markWidth / LOGO.width) * LOGO.height
const icons = [16, 32, 48, 180, 192, 512]
const jobs: Job[] = [
  {
    template: 'og.html',
    out: join(publicDirectory, 'og.png'),
    width: 1200,
    height: 630,
    values: {
      ...brand,
      DRAWING: createDrawing({
        x: (1200 - markWidth) / 2,
        y: (630 - markHeight) / 2,
        scale: markWidth / LOGO.width,
        width: 1200,
        height: 630,
        opacity: 1,
        grid: true,
        mark: true,
        inset: 56
      })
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
    .map((project) => ({
      template: 'project.html',
      out: join(publicDirectory, project.images.social ?? ''),
      width: 1200,
      height: 630,
      values: {
        BG: BRAND.paper,
        FG: BRAND.ink,
        LOGO: logo,
        // The construction lines without the mark, aligned to the text column
        // and the top of the screenshot, behind both.
        DRAWING: createDrawing({
          x: 64,
          y: 96,
          scale: 0.55,
          width: 1200,
          height: 630,
          opacity: 0.6,
          grid: false,
          mark: false,
          inset: 0
        }),
        NAME: escapeHtml(project.name),
        // Long names get a smaller size so they fit the 400px column.
        NAME_SIZE: String(project.name.length > 12 ? 46 : 58),
        SUMMARY: escapeHtml(project.summary),
        META: escapeHtml(`${project.year} · ${project.kind}`),
        IMAGE: join(publicDirectory, project.images.cover?.src ?? '')
      }
    }))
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
      deviceScaleFactor: 1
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
