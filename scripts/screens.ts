// Takes review screenshots of the built site into .screens/. Starts
// `vite preview` itself, so run `pnpm build` first. Run: pnpm screens
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, type Page } from 'playwright'

const PORT = 4174
const BASE = `http://localhost:${PORT}`
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, '.screens')
const errors: string[] = []

mkdirSync(out, { recursive: true })

const server = spawn(
  'pnpm',
  [
    'exec',
    'vite',
    'preview',
    '--port',
    String(PORT),
    '--strictPort',
    // A preview on the default port may already be running.
    '--bypass-lock'
  ],
  { cwd: root, stdio: 'ignore' }
)

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const response = await fetch(BASE)

      if (response.ok) {
        return
      }
    } catch {
      // Not up yet.
    }

    await new Promise((resolve) => setTimeout(resolve, 200))
  }

  throw new Error('vite preview did not start')
}

async function settle(page: Page) {
  await page.waitForLoadState('networkidle')
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 60))
    }

    await Promise.all(
      [...document.images].map((image) => image.decode().catch(() => undefined))
    )
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(1600)
}

function watch(page: Page, name: string) {
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      errors.push(`[${name}] ${message.type()}: ${message.text()}`)
    }
  })
  page.on('pageerror', (error) => {
    errors.push(`[${name}] pageerror: ${error.message}`)
  })
}

await waitForServer()

const browser = await chromium.launch()

try {
  const shots = [
    { name: 'home-desktop', path: '/', width: 1440, height: 900 },
    { name: 'home-mobile', path: '/', width: 390, height: 844, mobile: true },
    {
      name: 'home-dark',
      path: '/',
      width: 1440,
      height: 900,
      dark: true
    },
    {
      name: 'project-desktop',
      path: '/projects/rotion',
      width: 1440,
      height: 900
    },
    {
      name: 'project-mobile',
      path: '/projects/feg-gossau',
      width: 390,
      height: 844,
      mobile: true
    },
    {
      name: 'project-hub',
      path: '/projects/hub',
      width: 1440,
      height: 900
    },
    { name: 'not-found', path: '/404.html', width: 1440, height: 900 }
  ]

  for (const shot of shots) {
    const context = await browser.newContext({
      viewport: { width: shot.width, height: shot.height },
      deviceScaleFactor: shot.mobile ? 3 : 2,
      isMobile: shot.mobile ?? false,
      hasTouch: shot.mobile ?? false,
      colorScheme: shot.dark ? 'dark' : 'light'
    })
    const page = await context.newPage()

    watch(page, shot.name)
    await page.goto(BASE + shot.path)
    await settle(page)
    await page.screenshot({
      path: join(out, `${shot.name}.png`),
      fullPage: true
    })
    console.log(`wrote .screens/${shot.name}.png`)
    await context.close()
  }

  // Hydration check: every prerendered node must survive hydration.
  for (const path of ['/', '/projects/rotion', '/projects/hub']) {
    const page = await browser.newPage()
    let release = () => {}
    const gate = new Promise<void>((resolve) => {
      release = resolve
    })

    watch(page, `hydration ${path}`)
    await page.route(/\/assets\/index-.*\.js$/, async (route) => {
      await gate
      await route.continue()
    })
    await page.goto(BASE + path, { waitUntil: 'commit' })
    await page.waitForSelector('#root footer', { state: 'attached' })
    await page.evaluate(() => {
      Object.assign(window, {
        prerendered: [...document.querySelectorAll('#root *')]
      })
    })
    release()
    await page.waitForTimeout(1200)

    const result = await page.evaluate(() => {
      const nodes = (window as unknown as { prerendered: Element[] })
        .prerendered

      return {
        kept: nodes.filter((node) => node.isConnected).length,
        total: nodes.length
      }
    })

    console.log(
      `hydration ${path}: kept ${result.kept} of ${result.total} nodes`
    )
    await page.close()
  }

  const hero = async (
    name: string,
    options: {
      width: number
      height: number
      mobile?: boolean
      dark?: boolean
      wait: number
      pointer?: { x: number; y: number }
    }
  ) => {
    const context = await browser.newContext({
      viewport: { width: options.width, height: options.height },
      deviceScaleFactor: 2,
      isMobile: options.mobile ?? false,
      hasTouch: options.mobile ?? false,
      colorScheme: options.dark ? 'dark' : 'light'
    })
    const page = await context.newPage()

    watch(page, name)
    await page.goto(BASE, { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(options.wait)

    if (options.pointer) {
      await page.mouse.move(options.pointer.x - 80, options.pointer.y + 40)
      await page.mouse.move(options.pointer.x, options.pointer.y, {
        steps: 12
      })
      await page.waitForTimeout(900)
    }

    const section = page.locator('main section').first()

    await section.screenshot({ path: join(out, `${name}.png`) })
    console.log(`wrote .screens/${name}.png`)
    await context.close()
  }

  // The construction hero: mid draw-in, measuring under the cursor, in dark
  // mode and touring the measurements on a phone.
  await hero('hero-draw', { width: 1440, height: 900, wait: 700 })
  await hero('hero-measure', {
    width: 1440,
    height: 900,
    wait: 2600,
    pointer: { x: 560, y: 300 }
  })
  await hero('hero-measure-flag', {
    width: 1440,
    height: 900,
    wait: 2600,
    pointer: { x: 960, y: 150 }
  })
  await hero('hero-dark-measure', {
    width: 1440,
    height: 900,
    dark: true,
    wait: 2600,
    pointer: { x: 760, y: 420 }
  })
  await hero('hero-mobile-tour', {
    width: 390,
    height: 844,
    mobile: true,
    wait: 3200
  })

  // Dragging a corner: held far out with its measurements, after release
  // with the reset button, and on a phone with touch.
  const corner = async (page: Page, index: number) => {
    const box = await page
      .locator(`[data-part="corner-${index}"] circle`)
      .boundingBox()

    if (!box) {
      throw new Error(`corner ${index} not found`)
    }

    return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  }

  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2
    })
    const page = await context.newPage()
    const section = page.locator('main section').first()

    watch(page, 'hero-drag')
    await page.goto(BASE, { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(2600)

    const from = await corner(page, 2)

    await page.mouse.move(from.x - 40, from.y + 30)
    await page.mouse.move(from.x, from.y, { steps: 6 })
    await page.mouse.down()
    await page.mouse.move(from.x + 230, from.y + 90, { steps: 24 })
    await page.waitForTimeout(500)
    await section.screenshot({ path: join(out, 'hero-drag.png') })
    console.log('wrote .screens/hero-drag.png')
    await page.mouse.up()
    await page.mouse.move(1300, 120, { steps: 8 })
    await page.waitForTimeout(700)
    await section.screenshot({ path: join(out, 'hero-drag-reset.png') })
    console.log('wrote .screens/hero-drag-reset.png')
    await page.getByRole('button', { name: 'Reset' }).click()
    await page.waitForTimeout(900)

    const restored = await page.evaluate(() => ({
      reset: document
        .querySelector('[data-part="reset"]')
        ?.hasAttribute('data-on'),
      path: document.querySelector('[data-part="outline-0"]')?.getAttribute('d')
    }))

    console.log(`hero reset: ${JSON.stringify(restored)}`)
    await context.close()
  }

  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true
    })
    const page = await context.newPage()
    const cdp = await context.newCDPSession(page)
    const touch = async (
      type: 'touchStart' | 'touchMove' | 'touchEnd',
      x: number,
      y: number
    ) => {
      await cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: type === 'touchEnd' ? [] : [{ x, y }]
      })
    }

    watch(page, 'hero-mobile-drag')
    await page.goto(BASE, { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(3200)

    const from = await corner(page, 9)

    await touch('touchStart', from.x, from.y)

    for (let step = 1; step <= 16; step++) {
      await touch('touchMove', from.x - step * 6, from.y + step * 9)
    }

    await page.waitForTimeout(400)
    await page
      .locator('main section')
      .first()
      .screenshot({ path: join(out, 'hero-mobile-drag.png') })
    console.log('wrote .screens/hero-mobile-drag.png')
    await touch('touchEnd', 0, 0)
    console.log(
      `hero mobile drag scrolled: ${await page.evaluate(() => window.scrollY)}`
    )
    await context.close()
  }

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2
  })
  const page = await context.newPage()

  watch(page, 'interaction')
  await page.goto(BASE)
  await page.waitForLoadState('networkidle')

  const card = page.locator('#work li').first()

  await card.scrollIntoViewIfNeeded()
  await page.waitForTimeout(1200)
  await card.hover()
  await page.waitForTimeout(900)
  await page.screenshot({ path: join(out, 'card-hover.png') })
  console.log('wrote .screens/card-hover.png')
  await context.close()
} finally {
  await browser.close()
  server.kill()
}

if (errors.length > 0) {
  console.log(`\nConsole messages:\n${errors.join('\n')}`)
}
