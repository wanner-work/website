// Takes review screenshots of the built site into .screens/. Starts the
// built Nitro server itself, so run `pnpm build` first. Run: pnpm screens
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
  'node',
  ['--env-file-if-exists=.env', '.output/server/index.mjs'],
  { cwd: root, stdio: 'ignore', env: { ...process.env, PORT: String(PORT) } }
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

  throw new Error('the server did not start')
}

// The server does not exit on SIGTERM while its database pool is open, and
// the script would wait for it forever: give it a moment, then kill it.
async function stopServer() {
  if (server.exitCode !== null) {
    return
  }

  const exited = new Promise((resolve) => server.once('exit', resolve))

  server.kill()

  const timer = setTimeout(() => server.kill('SIGKILL'), 3000)

  await exited
  clearTimeout(timer)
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
    // The not-found page is served with status 404, which the browser logs.
    const expected =
      name === 'not-found' && message.text().includes('status of 404')

    if (
      !expected &&
      (message.type() === 'error' || message.type() === 'warning')
    ) {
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
    { name: 'not-found', path: '/404', width: 1440, height: 900 }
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

  // The intro of the hero is over: the corner is home, the cursor gone.
  const introStep = async (page: Page, step: string | null) => {
    await page.waitForFunction(
      (name) => {
        const section = document.querySelector('main section')

        return (
          section?.hasAttribute('data-ready') !== false &&
          section?.getAttribute('data-intro') === name
        )
      },
      step,
      { polling: 30, timeout: 10_000 }
    )
  }
  const introDone = async (page: Page) => {
    await introStep(page, null)
  }
  const flag = async (page: Page) =>
    page.evaluate(() =>
      document.querySelector('[data-part="outline-2"]')?.getAttribute('d')
    )

  const hero = async (
    name: string,
    options: {
      width: number
      height: number
      mobile?: boolean
      dark?: boolean
      wait: number
      // Wait for the intro to end before the wait above.
      intro?: boolean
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

    if (options.intro) {
      await introDone(page)
    }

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

  // The intro of the hero: deformed and filled before the cursor comes, the
  // cursor dragging the corner home with its coordinates, and the original
  // mark after it, on desktop, in dark mode and on a phone.
  const intros = [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'dark', width: 1440, height: 900, dark: true },
    { name: 'mobile', width: 390, height: 844, mobile: true }
  ]

  for (const intro of intros) {
    const context = await browser.newContext({
      viewport: { width: intro.width, height: intro.height },
      deviceScaleFactor: 2,
      isMobile: intro.mobile ?? false,
      hasTouch: intro.mobile ?? false,
      colorScheme: intro.dark ? 'dark' : 'light'
    })
    const page = await context.newPage()
    const section = page.locator('main section').first()
    const shoot = async (step: string) => {
      await section.screenshot({
        path: join(out, `hero-intro-${intro.name}-${step}.png`)
      })
      console.log(`wrote .screens/hero-intro-${intro.name}-${step}.png`)
    }

    watch(page, `hero-intro-${intro.name}`)
    await page.goto(BASE, { waitUntil: 'domcontentloaded' })
    await introStep(page, 'rest')
    await shoot('start')

    const deformed = await flag(page)

    await introStep(page, 'drag')
    await page.waitForTimeout(300)
    await shoot('drag')
    await introDone(page)
    await page.waitForTimeout(500)
    await shoot('end')

    const result = await page.evaluate(() => ({
      reset: document
        .querySelector('[data-part="reset"]')
        ?.hasAttribute('data-on'),
      drag: document
        .querySelector('[data-part="drag"]')
        ?.hasAttribute('data-on'),
      cursor: document
        .querySelector('[data-part="cursor"]')
        ?.getAttribute('opacity')
    }))

    console.log(
      `hero intro ${intro.name}: ${JSON.stringify({ deformed, end: await flag(page), ...result })}`
    )
    await context.close()
  }

  // Reduced motion: the original mark at once, no cursor.
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce'
    })
    const page = await context.newPage()

    watch(page, 'hero-intro-reduced')
    await page.goto(BASE)
    await page.waitForLoadState('networkidle')
    console.log(
      `hero intro reduced: ${JSON.stringify({
        flag: await flag(page),
        intro: await page
          .locator('main section')
          .first()
          .getAttribute('data-intro')
      })}`
    )
    await context.close()
  }

  // The construction hero: mid draw-in, measuring under the cursor, in dark
  // mode and touring the measurements on a phone.
  await hero('hero-draw', { width: 1440, height: 900, wait: 700 })
  await hero('hero-measure', {
    width: 1440,
    height: 900,
    intro: true,
    wait: 300,
    pointer: { x: 560, y: 300 }
  })
  await hero('hero-measure-flag', {
    width: 1440,
    height: 900,
    intro: true,
    wait: 300,
    pointer: { x: 960, y: 150 }
  })
  await hero('hero-dark-measure', {
    width: 1440,
    height: 900,
    dark: true,
    intro: true,
    wait: 300,
    pointer: { x: 760, y: 420 }
  })
  await hero('hero-mobile-tour', {
    width: 390,
    height: 844,
    mobile: true,
    intro: true,
    wait: 1200
  })

  // Dragging a corner: held far out with its measurements, after release
  // with the reset button, and on a phone with touch. Both wait for the
  // intro to end, since corners can't be grabbed while it runs.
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
    await page.waitForFunction(
      () => !document.querySelector('main section')?.hasAttribute('data-intro'),
      undefined,
      { timeout: 15000 }
    )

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
    await page.waitForFunction(
      () => !document.querySelector('main section')?.hasAttribute('data-intro'),
      undefined,
      { timeout: 15000 }
    )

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
  await stopServer()
}

if (errors.length > 0) {
  console.log(`\nConsole messages:\n${errors.join('\n')}`)
}
