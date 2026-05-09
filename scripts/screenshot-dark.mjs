// Capture dark-mode screenshots by injecting localStorage before page load.
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const BASE = process.env.BASE_URL || 'http://localhost:6300'
const OUT = path.resolve('audit-screenshots')

const routes = [
  { name: '01-home',      path: '/' },
  { name: '02-products',  path: '/products' },
  { name: '03-pdp',       path: '/products/acne-treatment-mask' },
  { name: '04-cart',      path: '/cart' },
  { name: '07-checkout-pay', path: '/checkout/payment' },
  { name: '08-about',     path: '/about' },
]

await mkdir(OUT, { recursive: true })
const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })

// Pre-seed dark theme into localStorage so the page paints in dark mode.
await context.addInitScript(() => {
  try { localStorage.setItem('skinvia-theme', 'dark') } catch {}
})

const page = await context.newPage()
for (const r of routes) {
  const url = BASE + r.path
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 })
  await page.waitForSelector('main h1, main h2', { timeout: 5000 }).catch(() => {})
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let total = 0
      const t = setInterval(() => {
        const h = document.documentElement.scrollHeight
        window.scrollBy(0, 600)
        total += 600
        if (total >= h) { clearInterval(t); resolve() }
      }, 80)
    })
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(400)
  const file = path.join(OUT, `${r.name}-dark.png`)
  await page.screenshot({ path: file, fullPage: true })
  console.log(`OK ${file}`)
}
await browser.close()
