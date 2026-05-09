# Digital-marketing — Skinvia

A premium DTC beauty/skincare e-commerce front-end built with React + Vite +
Tailwind CSS. Editorial pink/cream theme with a fully wired day/night theme,
per-route code splitting, route-aware Suspense skeletons, and motion that
respects `prefers-reduced-motion`.

Live preview (local): `http://localhost:6300` after `npm run build && npm run preview`.

## Stack

- React 18 + React Router 6
- Vite 6 build, per-route lazy chunks
- Tailwind CSS 3 (`darkMode: 'class'`)
- Playwright for the screenshot audit harness
- No runtime UI dependencies beyond React + RR

## Pages

`/` Home · `/products` (with `?category=` filter) · `/products/:slug` PDP ·
`/cart` · `/checkout/{address,shipping,payment}` · `/order-confirmed` · `/about`.

## Theming

Light tokens (`tailwind.config.js`):
- `cream` `#FBF5F0` page · `cream-2` `#F5EBE3` cards · `primary` `#D98A7B`
  coral · `ink` `#2A2320` text (never pure black).

Night tokens:
- `night` `#1B1714` page · `night-2` `#231D19` cards · `night-3` `#2E2622`
  raised · `moon`/`moon-2`/`moon-3` text.

Toggle persists in `localStorage` and pre-applies before paint to avoid
flash. Source: [`src/context/ThemeContext.jsx`](src/context/ThemeContext.jsx).

## Scripts

| Command | What it does |
|--------|--------------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build (per-route chunks) |
| `npm run preview` | Serve `dist/` locally on `:4173` |
| `node scripts/screenshot-audit.mjs` | 10 routes × desktop/mobile, status + console-error report |
| `node scripts/screenshot-dark.mjs` | 6 dark-theme captures |
| `node scripts/download-images.mjs` | Refresh the on-brand product imagery |
| `node scripts/generate-placeholders.mjs` | Regenerate the warm SVG product placeholders |

## Motion vocabulary

700ms reveal · 320ms route fade · 90ms grid stagger · cubic-bezier(0.22, 1,
0.36, 1) on every easing curve · hero parallax capped at 40px · sticky-nav
shrink past 40px scroll · auto-advancing carousel paused on hover/focus ·
button success flash on Add To Cart / Place Order. All disabled when
`prefers-reduced-motion: reduce`.

## Skill

Component conventions live in
[`.claude/skills/beauty-skincare-ui/SKILL.md`](.claude/skills/beauty-skincare-ui/SKILL.md)
(palette, typography, anti-patterns, accessibility checklist).
