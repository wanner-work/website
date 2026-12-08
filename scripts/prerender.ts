// Prerenders every route into dist/ after `vite build`: one HTML file per
// path with the rendered markup and route-specific head tags, plus 404.html
// and sitemap.xml. The server bundle in .ssr/ comes from src/server.tsx.
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync
} from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

interface RenderResult {
  html: string
  head: string
  found: boolean
}

interface ServerEntry {
  paths: string[]
  render: (pathname: string) => Promise<RenderResult>
}

process.env.NODE_ENV = 'production'

const SITE_URL = 'https://wanner.work'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssr = join(root, '.ssr')
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const entry = (await import(
  pathToFileURL(join(ssr, 'server.js')).href
)) as ServerEntry
const font = readdirSync(join(dist, 'assets')).find((name) =>
  /^geist-latin-wght-normal-.*\.woff2$/.test(name)
)
const preload = font
  ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n    `
  : ''

function writePage(file: string, result: RenderResult) {
  if (!template.includes('<!--app-head-->')) {
    throw new Error('index.html is missing the <!--app-head--> marker')
  }

  const html = template
    .replace('<!--app-head-->', preload + result.head)
    .replace('<!--app-html-->', result.html)

  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

for (const pathname of entry.paths) {
  const result = await entry.render(pathname)

  if (!result.found) {
    throw new Error(`${pathname} rendered as not found`)
  }

  const file =
    pathname === '/'
      ? join(dist, 'index.html')
      : join(dist, pathname.slice(1), 'index.html')

  writePage(file, result)
  console.log(`prerendered ${pathname}`)
}

writePage(join(dist, '404.html'), await entry.render('/404'))
console.log('prerendered 404.html')

const today = new Date().toISOString().slice(0, 10)
const urls = entry.paths
  .map(
    (pathname) =>
      `  <url>\n    <loc>${SITE_URL}${pathname}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
  )
  .join('\n')

writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
console.log('wrote sitemap.xml')

rmSync(ssr, { recursive: true, force: true })
