// Generate brand-matched SVG placeholders for slots where stock photography
// would be off-brand. These render warm cream/pink panels with the product
// name typeset in serif — guaranteed on-brand visuals when network photos fail.
import { writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const OUT = path.resolve('public/images')
await mkdir(OUT, { recursive: true })

const placeholders = [
  // Categories — circular, simple typography
  { file: 'cat-cleansers.svg',      label: 'Cleansers',       bg: '#F8DDD4', accent: '#D98A7B', shape: 'bottle' },
  { file: 'cat-toners.svg',         label: 'Toners',          bg: '#F5EBE3', accent: '#B86A5C', shape: 'bottle' },
  { file: 'cat-serums.svg',         label: 'Serums',          bg: '#FBF5F0', accent: '#D98A7B', shape: 'dropper' },
  { file: 'cat-moisturizer.svg',    label: 'Moisturizer',     bg: '#F8DDD4', accent: '#B86A5C', shape: 'jar' },
  { file: 'cat-acne-treatment.svg', label: 'Acne treatment',  bg: '#F5EBE3', accent: '#D98A7B', shape: 'tube' },
  { file: 'cat-sunscreen.svg',      label: 'Sun screen',      bg: '#FBF5F0', accent: '#B86A5C', shape: 'tube' },

  // Article tiles
  { file: 'art-glow.svg',        label: '5-Minute Glow Up',     bg: '#F8DDD4', accent: '#B86A5C', shape: 'sun' },
  { file: 'art-morning.svg',     label: 'Morning Routine',      bg: '#FBF5F0', accent: '#D98A7B', shape: 'sun' },
  { file: 'art-night.svg',       label: 'Night Rituals',        bg: '#F5EBE3', accent: '#B86A5C', shape: 'moon' },
  { file: 'art-acne-myths.svg',  label: 'Acne Myths',           bg: '#F8DDD4', accent: '#D98A7B', shape: 'leaf' },
  { file: 'art-skin-types.svg',  label: 'Know Your Skin',       bg: '#F5EBE3', accent: '#B86A5C', shape: 'drop' },
  { file: 'art-sunscreen.svg',   label: 'Sunscreen 101',        bg: '#FBF5F0', accent: '#D98A7B', shape: 'sun' },
]

const shapes = {
  bottle: (a) => `
    <rect x="380" y="280" width="240" height="380" rx="20" fill="${a}" opacity="0.18"/>
    <rect x="430" y="220" width="140" height="80" rx="10" fill="${a}" opacity="0.25"/>
    <rect x="420" y="420" width="160" height="2" fill="${a}" opacity="0.35"/>
    <rect x="420" y="450" width="120" height="2" fill="${a}" opacity="0.35"/>`,
  dropper: (a) => `
    <rect x="430" y="320" width="140" height="320" rx="15" fill="${a}" opacity="0.18"/>
    <rect x="450" y="260" width="100" height="80" rx="8" fill="${a}" opacity="0.3"/>
    <line x1="500" y1="180" x2="500" y2="260" stroke="${a}" stroke-width="14" stroke-linecap="round" opacity="0.3"/>`,
  jar: (a) => `
    <ellipse cx="500" cy="380" rx="160" ry="40" fill="${a}" opacity="0.15"/>
    <rect x="340" y="380" width="320" height="240" rx="20" fill="${a}" opacity="0.22"/>
    <ellipse cx="500" cy="380" rx="160" ry="35" fill="${a}" opacity="0.35"/>`,
  tube: (a) => `
    <rect x="400" y="220" width="200" height="440" rx="24" fill="${a}" opacity="0.2"/>
    <rect x="440" y="180" width="120" height="60" rx="6" fill="${a}" opacity="0.32"/>
    <line x1="500" y1="380" x2="500" y2="540" stroke="${a}" stroke-width="3" opacity="0.35"/>`,
  sun: (a) => `
    <circle cx="500" cy="400" r="120" fill="${a}" opacity="0.22"/>
    <g stroke="${a}" stroke-width="6" stroke-linecap="round" opacity="0.4">
      <line x1="500" y1="220" x2="500" y2="260"/>
      <line x1="500" y1="540" x2="500" y2="580"/>
      <line x1="320" y1="400" x2="360" y2="400"/>
      <line x1="640" y1="400" x2="680" y2="400"/>
      <line x1="370" y1="270" x2="395" y2="295"/>
      <line x1="605" y1="505" x2="630" y2="530"/>
      <line x1="630" y1="270" x2="605" y2="295"/>
      <line x1="395" y1="505" x2="370" y2="530"/>
    </g>`,
  moon: (a) => `
    <circle cx="500" cy="400" r="130" fill="${a}" opacity="0.22"/>
    <circle cx="540" cy="380" r="110" fill="#FBF5F0" opacity="0.95"/>
    <circle cx="450" cy="270" r="3" fill="${a}" opacity="0.5"/>
    <circle cx="630" cy="320" r="2" fill="${a}" opacity="0.5"/>
    <circle cx="370" cy="350" r="2" fill="${a}" opacity="0.5"/>`,
  leaf: (a) => `
    <path d="M500 250 C 580 280, 620 360, 600 460 C 560 540, 480 540, 440 480 C 400 400, 420 320, 500 250 Z"
          fill="${a}" opacity="0.22"/>
    <path d="M500 270 L 500 530" stroke="${a}" stroke-width="2" opacity="0.4"/>`,
  drop: (a) => `
    <path d="M500 240 C 560 320, 620 400, 580 470 C 550 530, 450 530, 420 470 C 380 400, 440 320, 500 240 Z"
          fill="${a}" opacity="0.25"/>`,
}

function svg({ label, bg, accent, shape, w = 1000, h = 800 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${bg}"/>
      <stop offset="1" stop-color="${bg}" stop-opacity="0.7"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  ${shapes[shape](accent)}
  <text x="${w / 2}" y="${h - 80}" text-anchor="middle"
        font-family="'Cormorant Garamond', Georgia, serif"
        font-size="44" fill="${accent}" font-style="italic">${label}</text>
  <text x="${w / 2}" y="${h - 40}" text-anchor="middle"
        font-family="Inter, sans-serif" letter-spacing="0.18em"
        font-size="11" fill="${accent}" opacity="0.7">SKINVIA</text>
</svg>`
}

for (const p of placeholders) {
  const out = path.join(OUT, p.file)
  await writeFile(out, svg(p))
  console.log(`OK ${p.file}`)
}
console.log(`\n${placeholders.length} placeholders generated.`)
