// Download a short looping beauty/skincare clip for the hero. We try several
// known-good Pexels CDN URLs and stop at the first that returns a small
// (<3 MB) MP4. Subtle, slow-motion, neutral-toned footage only.
import { mkdir, writeFile, stat } from 'node:fs/promises'
import path from 'node:path'

const OUT = path.resolve('public/videos/hero.mp4')
await mkdir(path.dirname(OUT), { recursive: true })

const candidates = [
  // Skincare drop / serum into water — calm, neutral, loops well
  'https://videos.pexels.com/video-files/8528799/8528799-uhd_2560_1440_25fps.mp4',
  'https://videos.pexels.com/video-files/4969979/4969979-hd_1920_1080_25fps.mp4',
  'https://videos.pexels.com/video-files/8540308/8540308-hd_1920_1080_25fps.mp4',
  'https://videos.pexels.com/video-files/3192106/3192106-uhd_2560_1440_30fps.mp4',
  'https://videos.pexels.com/video-files/5998479/5998479-hd_1920_1080_25fps.mp4',
  'https://videos.pexels.com/video-files/7625066/7625066-uhd_2560_1440_25fps.mp4',
  // Smaller fallback options
  'https://videos.pexels.com/video-files/4669571/4669571-hd_1280_720_30fps.mp4',
  'https://videos.pexels.com/video-files/3192115/3192115-hd_1920_1080_25fps.mp4',
]

const MAX_BYTES = 3_500_000 // 3.5 MB cap so we don't ship a heavy hero

try {
  const s = await stat(OUT)
  if (s.size > 100_000) {
    console.log(`already cached (${(s.size / 1024).toFixed(0)} KB)`)
    process.exit(0)
  }
} catch {}

for (const url of candidates) {
  try {
    console.log(`trying: ${url.slice(-60)}`)
    const head = await fetch(url, { method: 'HEAD', redirect: 'follow' })
    if (!head.ok) { console.log(`  HTTP ${head.status}`); continue }
    const len = parseInt(head.headers.get('content-length') || '0', 10)
    if (len && len > MAX_BYTES) {
      console.log(`  too large (${(len / 1024 / 1024).toFixed(1)} MB)`)
      continue
    }
    const resp = await fetch(url, { redirect: 'follow' })
    if (!resp.ok) { console.log(`  HTTP ${resp.status}`); continue }
    const buf = Buffer.from(await resp.arrayBuffer())
    if (buf.length > MAX_BYTES) {
      console.log(`  too large after download (${(buf.length / 1024 / 1024).toFixed(1)} MB)`)
      continue
    }
    await writeFile(OUT, buf)
    console.log(`OK ${(buf.length / 1024).toFixed(0)} KB -> ${path.relative(process.cwd(), OUT)}`)
    process.exit(0)
  } catch (e) {
    console.log(`  err: ${e.message}`)
  }
}
console.log('No candidate worked. Hero will fall back to image.')
process.exit(1)
