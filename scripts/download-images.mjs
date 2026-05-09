import { mkdir, writeFile, access } from 'node:fs/promises'
import path from 'node:path'

const OUT_DIR = path.resolve('public/images')
await mkdir(OUT_DIR, { recursive: true })

// On-brand pink/cream/warm beauty photography. All Unsplash, sized for layout
// (cards 900px, hero 1200px). Curated for warm-tone consistency.
const sources = {
  // Hero / editorial
  'hero-model.jpg':         'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200&q=85&auto=format&fit=crop',
  'about-flagship.jpg':     'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1000&q=85&auto=format&fit=crop',
  'benefits-towel.jpg':     'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1200&q=85&auto=format&fit=crop',

  // Skin concerns (square card thumbs)
  'concern-acne.jpg':       'https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?w=900&q=85&auto=format&fit=crop',
  'concern-brightening.jpg':'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&q=85&auto=format&fit=crop',
  'concern-night.jpg':      'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=900&q=85&auto=format&fit=crop',
  // concern-ubtan.jpg already on disk — leave untouched

  // Categories (round, smaller — show product close-up)
  'cat-cleansers.jpg':      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&auto=format&fit=crop',
  'cat-toners.jpg':         'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=85&auto=format&fit=crop',
  'cat-serums.jpg':         'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=85&auto=format&fit=crop',
  'cat-moisturizer.jpg':    'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=85&auto=format&fit=crop',
  'cat-acne-treatment.jpg': 'https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?w=600&q=85&auto=format&fit=crop',
  'cat-sunscreen.jpg':      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=85&auto=format&fit=crop',

  // Articles / editorial tiles (4:5)
  'art-morning.jpg':        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=900&q=85&auto=format&fit=crop',
  'art-glow.jpg':           'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=900&q=85&auto=format&fit=crop',
  'art-night.jpg':          'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=900&q=85&auto=format&fit=crop',
  'art-sunscreen.jpg':      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&q=85&auto=format&fit=crop',
  'art-acne-myths.jpg':     'https://images.unsplash.com/photo-1591382386627-349b692688ff?w=900&q=85&auto=format&fit=crop',
  'art-skin-types.jpg':     'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&auto=format&fit=crop',
}

let okCount = 0
let skipCount = 0
const failures = []

for (const [filename, url] of Object.entries(sources)) {
  const out = path.join(OUT_DIR, filename)
  try {
    await access(out)
    skipCount++
    continue
  } catch {}
  try {
    const resp = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (skinvia-asset-fetch)' },
      redirect: 'follow',
    })
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    const buf = Buffer.from(await resp.arrayBuffer())
    await writeFile(out, buf)
    okCount++
    console.log(`OK ${filename}  (${(buf.length / 1024).toFixed(0)} KB)`)
  } catch (e) {
    failures.push({ filename, url, err: e.message })
    console.log(`FAIL ${filename}  -- ${e.message}`)
  }
}

console.log(`\nDone. ${okCount} downloaded, ${skipCount} cached, ${failures.length} failed.`)
if (failures.length) {
  console.log(JSON.stringify(failures, null, 2))
  process.exitCode = 1
}
