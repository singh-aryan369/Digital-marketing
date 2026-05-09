import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const BASE = process.env.BASE_URL || 'http://localhost:5174'
const OUT = path.resolve('audit-screenshots')

const routes = [
  { name: '01-home',           path: '/',                              minBody: 1500 },
  { name: '02-products',       path: '/products',                      minBody: 400 },
  { name: '03-pdp',            path: '/products/acne-treatment-mask',  minBody: 800 },
  { name: '04-cart',           path: '/cart',                          minBody: 30  }, // empty cart copy
  { name: '05-checkout-addr',  path: '/checkout/address',              minBody: 200 },
  { name: '06-checkout-ship',  path: '/checkout/shipping',             minBody: 200 },
  { name: '07-checkout-pay',   path: '/checkout/payment',              minBody: 200 },
  { name: '08-about',          path: '/about',                         minBody: 600 },
  { name: '09-order-confirm',  path: '/order-confirmed',               minBody: 80  },
  { name: '10-not-found',      path: '/this-does-not-exist',           minBody: 50  },
]

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile',  width: 390,  height: 844 },
]

await mkdir(OUT, { recursive: true })

const browser = await chromium.launch()
const results = []

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()

  for (const r of routes) {
    const url = BASE + r.path
    const consoleErrs = []
    const failedReqs = []
    const onConsole = (msg) => { if (msg.type() === 'error') consoleErrs.push(msg.text()) }
    const onFailed = (req) => failedReqs.push({ url: req.url(), err: req.failure()?.errorText })
    const onPageError = (err) => consoleErrs.push(`pageerror: ${err.message}`)
    page.on('console', onConsole)
    page.on('requestfailed', onFailed)
    page.on('pageerror', onPageError)

    const start = Date.now()
    try {
      const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 })
      const status = resp ? resp.status() : 0
      await page.waitForSelector('main h1, main h2', { timeout: 5000 }).catch(() => {})

      // Auto-scroll the page to bottom to trigger IntersectionObserver-based reveals
      await page.evaluate(async () => {
        await new Promise((resolve) => {
          let total = 0
          const distance = 600
          const timer = setInterval(() => {
            const scrollHeight = document.documentElement.scrollHeight
            window.scrollBy(0, distance)
            total += distance
            if (total >= scrollHeight) {
              clearInterval(timer)
              resolve()
            }
          }, 80)
        })
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(400) // let final transitions settle

      const title = await page.title()
      const h1 = (await page.locator('main h1').first().textContent().catch(() => '') || '').trim()
      const bodyLen = await page.locator('main').innerText().then((t) => t.length).catch(() => 0)
      const ms = Date.now() - start
      const file = path.join(OUT, `${r.name}-${vp.name}.png`)
      await page.screenshot({ path: file, fullPage: true })

      // Filter out cosmetic console errors that don't affect rendering
      const blockingConsoleErrs = consoleErrs.filter((e) =>
        !/Failed to load resource/i.test(e) && // image 404s — not blocking
        !/favicon/i.test(e),
      )

      results.push({
        route: r.path,
        vp: vp.name,
        status,
        title,
        h1: h1.slice(0, 60),
        ms,
        bodyLen,
        consoleErrs: blockingConsoleErrs.length,
        consoleErrsAll: consoleErrs.length,
        failedReqs: failedReqs.length,
        ok: status === 200 && bodyLen >= r.minBody && blockingConsoleErrs.length === 0,
        screenshot: file,
        firstError: blockingConsoleErrs[0] || null,
      })
    } catch (e) {
      results.push({ route: r.path, vp: vp.name, error: e.message })
    }
    page.off('console', onConsole)
    page.off('requestfailed', onFailed)
    page.off('pageerror', onPageError)
  }

  await context.close()
}

await browser.close()

console.log('\n=== AUDIT REPORT ===\n')
const cols = [
  { k: 'route', w: 30 }, { k: 'vp', w: 9 }, { k: 'status', w: 8 },
  { k: 'ms', w: 7 }, { k: 'bodyLen', w: 9 }, { k: 'consoleErrs', w: 13 },
  { k: 'failedReqs', w: 11 }, { k: 'ok', w: 6 }, { k: 'h1', w: 30 },
]
console.log(cols.map((c) => c.k.padEnd(c.w)).join(''))
console.log('-'.repeat(cols.reduce((s, c) => s + c.w, 0)))
for (const r of results.filter((x) => x.route)) {
  console.log(cols.map((c) => String(r[c.k] ?? '').slice(0, c.w - 1).padEnd(c.w)).join(''))
}

const issues = results.filter((r) => r.error || r.ok === false)
if (issues.length) {
  console.log('\nISSUES:')
  for (const i of issues) console.log(JSON.stringify(i))
  process.exitCode = 1
} else {
  console.log('\nAll routes OK.')
}
