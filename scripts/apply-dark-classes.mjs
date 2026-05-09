// One-shot codemod: append `dark:` variants where light tokens appear in
// className strings. Idempotent — only fires when the dark counterpart isn't
// already present in the same className value.
import { readFile, writeFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve('src')

const PAIRS = [
  // [light, dark]
  [/\btext-ink-3\b/, 'dark:text-moon-3'],
  [/\btext-ink-2\b/, 'dark:text-moon-2'],
  [/\btext-ink\b(?!-)/, 'dark:text-moon'],
  [/\bbg-cream-2\b/, 'dark:bg-night-2'],
  [/\bbg-cream\b(?!-)/, 'dark:bg-night'],
  [/\bbg-white\b/, 'dark:bg-night-3'],
  [/\bborder-line\b(?!-)/, 'dark:border-line-dark'],
  [/\btext-primary\b(?!-)/, 'dark:text-primary-soft'],
]

async function* walk(dir) {
  for (const name of await readdir(dir)) {
    const p = path.join(dir, name)
    const st = await stat(p)
    if (st.isDirectory()) yield* walk(p)
    else if (p.endsWith('.jsx')) yield p
  }
}

// Match a className-like attribute value: className={`...`} | className="..." | className='...'
const RX = /\b(className\s*=\s*)((?:\{`)|"|')([^`"']*?)((?:`\})|"|')/g

function transformClass(value) {
  let out = value
  for (const [light, darkCls] of PAIRS) {
    if (light.test(out) && !out.includes(darkCls)) {
      // append the dark counterpart adjacent to first occurrence
      out = out.replace(light, (m) => `${m} ${darkCls}`)
    }
  }
  return out
}

let changed = 0
for await (const file of walk(ROOT)) {
  const src = await readFile(file, 'utf8')
  let any = false
  const out = src.replace(RX, (full, attr, openQ, body, closeQ) => {
    const transformed = transformClass(body)
    if (transformed === body) return full
    any = true
    return `${attr}${openQ}${transformed}${closeQ}`
  })
  if (any) {
    await writeFile(file, out)
    changed++
    console.log(`  ${path.relative(ROOT, file)}`)
  }
}
console.log(`\n${changed} files updated.`)
