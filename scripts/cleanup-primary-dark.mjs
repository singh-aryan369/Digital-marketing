// Remove the spurious `dark:text-primary-soft` that was over-applied by the
// previous codemod. `text-primary` (#D98A7B) is warm enough to read on the
// dark night background — it doesn't need a soft variant by default.
import { readFile, writeFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve('src')

async function* walk(dir) {
  for (const name of await readdir(dir)) {
    const p = path.join(dir, name)
    const st = await stat(p)
    if (st.isDirectory()) yield* walk(p)
    else if (p.endsWith('.jsx')) yield p
  }
}

let changed = 0
for await (const file of walk(ROOT)) {
  const src = await readFile(file, 'utf8')
  // Only strip the codemod's automatic addition. Keep manual ones by leaving
  // anything like dark:hover:text-primary-soft or dark:focus:text-primary-soft alone.
  const out = src.replace(/ dark:text-primary-soft\b/g, '')
  if (out !== src) {
    await writeFile(file, out)
    changed++
    console.log(`  ${path.relative(ROOT, file)}`)
  }
}
console.log(`\n${changed} files cleaned.`)
