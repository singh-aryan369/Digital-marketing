---
name: beauty-skincare-ui
description: UI/UX guidelines for beauty, skincare, and cosmetics e-commerce websites. Use when designing or reviewing premium DTC beauty interfaces — covers the warm pink/cream palette, refined serif/sans pairing, product imagery rules, e-commerce flow patterns (PDP/cart/checkout), and conversion-focused trust signals. Trigger when the user asks for beauty/skincare/cosmetics/spa UI work, or references the Skinvia-style theme.
---

# Beauty / Skincare UI / UX guidelines

A reusable design system + checklist for building premium DTC beauty and skincare e-commerce sites. Beauty buyers expect editorial polish (think Glossier, Tatcha, Drunk Elephant) — these rules encode the non-obvious decisions and avoid the sales-y plastic look that erodes trust in this category.

## Core principles (in priority order)

1. **Editorial calm, not retail noise.** Generous whitespace, refined typography, soft transitions. No flashing badges, countdown timers, or banner stacking.
2. **Photography is the brand.** Product shots and skin imagery do most of the work — UI recedes. Avoid heavy gradients, drop shadows, or competing illustration on hero areas.
3. **Show the routine, not just the product.** Group products by skin concern AND by category. Buyers shop both ways.
4. **Make the PDP do its job.** Price, ingredients, how-to-use, before/after, and reviews must all be reachable without leaving the page.
5. **Checkout is a step-by-step path, not a wall.** Address → Shipping → Payment with a visible stepper. Every step shows an order summary so the user knows what they're paying for.
6. **WCAG 2.1 AA on top of all of the above.** Beauty audiences skew older than fashion; legibility wins over cleverness.

## Color system — pink/cream theme

| Role | Token | Hex | Use |
|------|-------|-----|-----|
| Brand primary | `--c-primary` | `#D98A7B` | Logo, primary CTAs, link accents (warm coral/rose) |
| Brand primary dark | `--c-primary-dark` | `#B86A5C` | Hover, pressed states |
| Cream surface | `--c-cream` | `#FBF5F0` | Page background, hero panels |
| Cream-2 | `--c-cream-2` | `#F5EBE3` | Section alternation, card backgrounds |
| Soft pink | `--c-pink-soft` | `#F8DDD4` | Category pills, badge fills, decorative shapes |
| Ink | `--c-ink` | `#2A2320` | Primary text (warm near-black, never pure #000) |
| Ink-2 | `--c-ink-2` | `#5A4F49` | Body text on cream |
| Ink-3 | `--c-ink-3` | `#8A7E76` | Meta text, captions |
| Hairline | `--c-line` | `#E8DDD4` | Card borders, dividers — always 1px |
| Success | `--c-success` | `#5C8A5A` | "In stock", confirmations |
| Sale red | `--c-sale` | `#C44A3A` | Strikethrough crossover only |

**Rules:**
- Never use pure black (`#000`) or pure white (`#FFF`) for type on cream — looks cold and breaks the warm aesthetic. Use `--c-ink` on `--c-cream`.
- Saturated colors only on the CTA button and the logo wordmark. Everything else is the palette above.
- All text ≥4.5:1 contrast on its background (≥3:1 for ≥18px or bold ≥14px). `--c-ink-3` only on `--c-cream`, never on `--c-cream-2`.

## Typography

- **Display / headings:** humanist serif with low-contrast strokes (Cormorant Garamond, Fraunces, Playfair Display, DM Serif Display). Conveys care, craft, refinement. Hero size 56–80px desktop, 36–44px mobile.
- **Body:** modern geometric sans (Inter, Plus Jakarta Sans, Manrope). 16–17px base.
- **Letter-spacing:** -0.01em to -0.02em on display sizes, normal on body. Section eyebrows ("ABOUT US", "SHOP BY CATEGORIES") are uppercase tracked +0.15em at ~12–13px.
- **Line-height:** 1.1–1.2 on display, 1.5–1.65 on body.
- **Line length:** cap at 60–70 characters for body. Heroes and editorial blocks can run wider with bigger leading.

## Layout & spacing

- 8px grid. Section vertical padding ≥80px desktop, ≥48px mobile.
- Container max-width ~1240px. Editorial text columns ~640–760px.
- Hero is half-width imagery + half-width type lockup on desktop, stacked on mobile (image first or second based on which side dominates).
- Section eyebrow + centered serif headline is the canonical section header — use consistently.

## Components — required patterns

### Header
- Logo (serif wordmark with a thin tagline below it like "The perfect skin"), centered or left.
- Right side: nav (Home / Products / About) + search icon + cart icon with item count.
- Background: `--c-cream`. No drop shadow. Optional 1px hairline bottom on scroll.
- Sticky on scroll, never overlapping hero photography on first paint.

### Hero
- Two-column: serif headline (3 lines max) + supporting body copy + primary CTA, paired with a single high-quality skin/product photograph.
- CTA: filled `--c-primary` button with white text, sentence-case, ~14–16px. Pair with a small play-icon ghost button when there's a video.

### Product card
- Square photo on `--c-cream-2` background (never on white), product name in serif, optional 1-line description, price (with strikethrough original if discounted), and either "Add To Cart" filled CTA or "Buy Now" link.
- 1px `--c-line` border with subtle radius (4–8px). No box shadows.
- Hover: photo scales 1.02 over 250–300ms, border darkens one step.

### "Shop by Skin Concerns" carousel
- Horizontal scroll of 4 product tiles with prev/next chevrons. Each tile = product photo + name + "Buy Now" link.
- "View All >" anchor to the right of the section title.

### "Shop by Categories" circle grid
- Circular category images (Cleansers, Toners, Serums, Moisturizer, Acne treatment, Sun screen) with name below. Fully round, no border, drop into cream background.

### Product detail page (PDP)
- Left: large image gallery with thumbnails below + prev/next arrows. Background `--c-cream` with subtle inset.
- Right column: product name (serif), strikethrough price + active price, short description, vendor / SKU / availability / tags meta, size selector pill, qty stepper, "ADD TO CART" + heart wishlist, "BUY IT NOW" full-width primary, share row, stock status.
- Below the fold: full-width accordions for Product Overview / How To Use / At A Glance / Ingredients / Other Details. One open at a time.
- Below accordions: Delivery & Returns block, return policy link.

### Cart
- Two columns. Left: line items with thumbnail, name + variant, qty stepper, remove link. Right: sticky Order Summary card with Price, Discount, Shipping, Coupon Applied, TOTAL, Estimated Delivery, Coupon Code input, "Proceed to Checkout" filled CTA, plus a discount banner ("10% Instant Discount with…").
- Empty cart state must have an illustration + "Continue shopping" CTA.

### Checkout stepper
- Top: `Address > Shipping > Payment` with the active step in `--c-primary`, completed steps with a check, future steps muted.
- Same Order Summary card on every step (right column).
- Address step: saved address cards with HOME / OFFICE pill, radio select, Edit/Remove links, "+ Add New Address" link, "Continue to Shipping" CTA.
- Shipping step: shipment method radios (Free Regular / $X.XX Priority / Schedule a date).
- Payment step: saved card list with brand mark + last-4 + expiry, "+ Add Payment method" link.

### Footer
- Two columns: Information (About Us, Terms & condition, Track Your Order, Contact Us with phone) and Stay Connected (LIKE US ON FACEBOOK + social icons, SIGN UP FOR OUR NEWSLETTER input + Submit). Cream-2 background, top hairline.

## Imagery rules

- All product photography on `--c-cream-2` (never on pure white). Maintains warmth and consistency.
- Skin/face photography: warm-lit, neutral tones, no heavy retouching, diverse skin tones across the site.
- No stock-photo "happy white woman pointing at face" cliché shots — use editorial-style imagery.
- Aspect ratios: hero 4:5 or 1:1, product card 1:1, article tile 4:5.
- All imagery lazy-loaded below the fold; LCP image preloaded.

## Motion

- Section reveal: opacity 0→1 + 16px upward translate, 500–700ms, `cubic-bezier(0.22, 1, 0.36, 1)`, IntersectionObserver triggered (not scroll-listener).
- Hover transforms: 200–300ms.
- Carousel: 300ms ease.
- Disable all decorative motion if `prefers-reduced-motion: reduce`.

## Accessibility checklist (must pass before ship)

- [ ] Every interactive element has a visible focus state (`:focus-visible` outline ≥2px in `--c-primary` or ink).
- [ ] Skip-to-content link as the first focusable element.
- [ ] All `<img>` have meaningful `alt` (or `alt=""` for decorative).
- [ ] Color is never the only means of conveying state (use icons + text — e.g., the active checkout step has both color AND a chevron).
- [ ] Form inputs have associated `<label>` (not placeholder-only). Coupon, newsletter, address forms all conform.
- [ ] Heading hierarchy logical (one `<h1>` per page; no skips).
- [ ] Touch targets ≥44×44px. Qty stepper buttons specifically — easy to mis-hit.
- [ ] `prefers-reduced-motion` respected.
- [ ] All `<a>` and `<button>` reachable by keyboard with logical tab order.
- [ ] `lang` attribute on `<html>`.
- [ ] Cart count announced with `aria-live="polite"` region.

## Performance targets

- Lighthouse Performance ≥90 (mobile), Accessibility ≥95.
- LCP <2.5s, CLS <0.1, INP <200ms.
- Bundle: critical JS <140KB gzipped initial route.
- Images: lazy-load below-the-fold, modern formats (WebP/AVIF) with fallbacks, explicit width/height.
- Fonts: `display=swap`, preconnect to font CDN, subset to Latin, max 2 families × 2 weights each.

## Trust patterns — always include

1. **Real reviews with verified-purchase markers** on PDP.
2. **Ingredients shown verbatim** — full list in an accordion. Beauty buyers check for actives and allergens.
3. **Vendor / brand attribution** on every PDP (Skinvia, Skin White, etc.).
4. **Return policy link** prominently on PDP and footer.
5. **Estimated delivery date** on cart and checkout.
6. **Discount banners with explicit T&C** ("10% Instant Discount with X bank Debit Cards on a min spend of $150").
7. **Stock status** ("In Stock") visible on PDP.
8. **Newsletter** with single-input + clear value prop ("first to know about new launches").

## Anti-patterns — never do

- Auto-playing video with sound on hero.
- Pop-up email capture before content is reachable. (Inline newsletter only.)
- Stock pink "girl boss" cliché photography.
- Fake countdown timers / fake "X people viewing" social proof.
- Aggressive "ONLY 2 LEFT!!!" inventory shouting.
- More than one primary CTA per viewport.
- Carousel-only content — important info must be statically reachable.
- Over-rounded buttons (pill buttons read low-trust); 4–8px radius is the sweet spot here.
- Pure white cards on cream background — breaks the warm aesthetic.
- Tabbed PDP info (use accordions; tabs hide ingredients).

## Page templates

A complete beauty/skincare site has at minimum:
1. **Home** — hero, "Shop by Skin Concerns" carousel, "Shop by Categories" circle grid, featured products grid, "Discover a [Brand] Flagship" editorial block, before/after or routine grid, featured PDPs strip, blog/articles grid, newsletter, footer.
2. **Product listing** — filter rail (Category, Skin concern, Price) + grid.
3. **Product detail** — gallery, info column, accordion content blocks, related products, reviews.
4. **Cart** — items + sticky order summary.
5. **Checkout** — Address → Shipping → Payment stepper.
6. **About** — brand story, founders, philosophy, accreditations if applicable.
7. **Account** — orders, addresses, wishlist (optional v1).

## Audit before shipping

Run these in order:
1. `npm run build` — bundle size sanity (initial JS <140KB gzipped).
2. Lighthouse mobile run on Home, PDP, Cart, Checkout — Performance, Accessibility each ≥90.
3. Manual keyboard test — tab through every page, every CTA reachable.
4. Color-contrast audit on every text/background pair — no AA failures.
5. Mobile device test — 360px width minimum, no horizontal scroll, qty stepper still tappable.
6. Cart math test — add, increment, decrement, remove; totals always reconcile.
7. Form test — submit empty, submit invalid, submit valid; errors announced.
8. Screenshot every page at desktop (1440px) and mobile (390px) widths and eyeball for empty states / overlap / dead images.

If any fails, fix root cause (don't suppress) and re-run the full audit.
