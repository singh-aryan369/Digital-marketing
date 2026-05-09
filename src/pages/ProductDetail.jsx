import { useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { findProduct, products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import Accordion from '../components/Accordion.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = findProduct(slug)
  const navigate = useNavigate()
  const { dispatch } = useCart()
  const [active, setActive] = useState(0)
  const [size, setSize] = useState(product?.sizes?.[0] || '')
  const [qty, setQty] = useState(1)
  const [wishlisted, setWishlisted] = useState(false)
  const [added, setAdded] = useState(false)
  const flashTimer = useRef(null)

  if (!product) {
    return (
      <section className="container-x py-24 text-center">
        <p className="font-serif text-3xl text-primary">Product not found</p>
        <Link to="/products" className="link-arrow mt-4 inline-flex">Back to all products</Link>
      </section>
    )
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image]

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM', product, qty, size })
    setAdded(true)
    if (flashTimer.current) clearTimeout(flashTimer.current)
    flashTimer.current = setTimeout(() => setAdded(false), 900)
  }
  const buyNow = () => {
    dispatch({ type: 'ADD_ITEM', product, qty, size })
    navigate('/checkout/address')
  }

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3)

  return (
    <section className="container-x py-12 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-xs text-ink-3 dark:text-moon-3 mb-6">
        <Link to="/" className="hover:text-primary">Home</Link> <span aria-hidden>/</span>{' '}
        <Link to="/products" className="hover:text-primary">Products</Link> <span aria-hidden>/</span>{' '}
        <span className="text-ink-2 dark:text-moon-2">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square bg-cream-2 dark:bg-night-2 rounded overflow-hidden">
            <img
              src={gallery[active]}
              alt={`${product.name} — view ${active + 1}`}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => setActive((a) => (a - 1 + gallery.length) % gallery.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream/90 dark:bg-night-3/90 border border-line dark:border-line-dark text-ink dark:text-moon hover:text-primary inline-flex items-center justify-center transition-colors shadow-soft"
            >‹</button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setActive((a) => (a + 1) % gallery.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream/90 dark:bg-night-3/90 border border-line dark:border-line-dark text-ink dark:text-moon hover:text-primary inline-flex items-center justify-center transition-colors shadow-soft"
            >›</button>
            <button
              type="button"
              aria-label="Zoom"
              className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-cream/90 dark:bg-night-3/90 border border-line dark:border-line-dark inline-flex items-center justify-center transition-colors shadow-soft"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>
            </button>
          </div>
          <ul className="mt-4 flex gap-3">
            {gallery.map((src, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-current={active === i}
                  className={`w-16 h-16 rounded overflow-hidden border ${active === i ? 'border-primary' : 'border-line'} bg-cream-2`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Info column */}
        <div>
          <h1 className="font-serif text-4xl lg:text-5xl text-primary leading-tight">{product.name}</h1>
          <div className="mt-3 flex items-baseline gap-3">
            {product.originalPrice > product.price && (
              <span className="text-ink-3 dark:text-moon-3 line-through">Rs. {product.originalPrice}</span>
            )}
            <span className="text-2xl text-ink dark:text-moon font-medium">Rs. {product.price}</span>
          </div>
          <p className="mt-5 text-sm text-ink-2 dark:text-moon-2 leading-relaxed max-w-md">{product.description}</p>

          <dl className="mt-6 space-y-1 text-sm">
            <div><dt className="inline text-ink-3 dark:text-moon-3">Vendor: </dt><dd className="inline text-ink-2 dark:text-moon-2">{product.vendor}</dd></div>
            <div><dt className="inline text-ink-3 dark:text-moon-3">SKU: </dt><dd className="inline text-ink-2 dark:text-moon-2">{product.sku}</dd></div>
            <div><dt className="inline text-ink-3 dark:text-moon-3">Availability: </dt><dd className="inline text-ink-2 dark:text-moon-2">{product.availability}</dd></div>
            <div><dt className="inline text-ink-3 dark:text-moon-3">Tags: </dt><dd className="inline text-ink-2 dark:text-moon-2">{product.tags.join(', ')}</dd></div>
          </dl>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-eyebrow text-ink-3 dark:text-moon-3 mb-2">Size: {size}</p>
            <div className="flex gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`px-4 py-2 text-xs border rounded-full transition-colors ${
                    s === size ? 'border-primary text-primary' : 'border-line text-ink-2 hover:border-primary'
                  }`}
                >{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center border border-line dark:border-line-dark rounded">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 text-ink dark:text-moon hover:text-primary">−</button>
              <span className="w-10 text-center text-sm" aria-live="polite">{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="w-10 h-10 text-ink dark:text-moon hover:text-primary">+</button>
            </div>
            <button
              type="button"
              onClick={addToCart}
              aria-live="polite"
              className={`px-6 py-2.5 border border-primary text-xs font-medium tracking-wide uppercase transition-all duration-200 ease-soft rounded active:scale-[0.97] ${
                added
                  ? 'bg-primary text-white border-primary'
                  : 'text-primary hover:bg-primary hover:text-white'
              }`}
            >
              {added ? (
                <span className="inline-flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  Added
                </span>
              ) : 'Add To Cart'}
            </button>
            <button
              type="button"
              aria-label="Add to wishlist"
              aria-pressed={wishlisted}
              onClick={() => setWishlisted((v) => !v)}
              className={`w-11 h-11 border rounded inline-flex items-center justify-center transition-colors ${
                wishlisted ? 'border-primary text-primary' : 'border-line text-ink-3 hover:text-primary hover:border-primary'
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg>
            </button>
          </div>

          <button
            type="button"
            onClick={buyNow}
            className="btn-primary mt-4 w-full uppercase tracking-eyebrow"
          >
            Buy It Now
          </button>

          <div className="mt-5 flex items-center gap-3 text-sm text-ink-3 dark:text-moon-3">
            <span>Share:</span>
            <a href="#" aria-label="Share on Facebook" className="hover:text-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 9H16V6h-2.5C11 6 10 7.3 10 9.5V11H8v3h2v8h3v-8h2.4l.6-3H13V9.6c0-.4.2-.6.5-.6Z"/></svg>
            </a>
            <a href="#" aria-label="Share on Instagram" className="hover:text-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>
            </a>
          </div>

          <p className="mt-4 inline-block text-xs px-3 py-1 rounded-full bg-primary-soft text-primary-dark">In Stock</p>

          <div className="mt-8">
            <h2 className="font-medium text-ink dark:text-moon mb-2">Delivery &amp; Returns</h2>
            <p className="text-sm text-ink-2 dark:text-moon-2 leading-relaxed max-w-md">{product.delivery}</p>
            <a href="#" className="link-arrow mt-3 inline-flex">Our Return Policy</a>
          </div>
        </div>
      </div>

      {/* Accordions */}
      <div className="mt-14 max-w-3xl mx-auto">
        <Accordion items={[
          { title: 'Product Overview', body: product.overview },
          { title: 'How To Use', body: product.howToUse },
          { title: 'At A Glance', body: <ul className="list-disc pl-5 space-y-1">{product.glance.map((g) => <li key={g}>{g}</li>)}</ul> },
          { title: 'Ingredients', body: product.ingredients },
          { title: 'Other Details', body: 'Made in Pakistan. Store in a cool, dry place away from direct sunlight.' },
        ]} />
      </div>

      {/* Reviews */}
      <div className="mt-16 max-w-3xl mx-auto">
        <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
          <h2 className="font-serif text-3xl text-primary">Reviews</h2>
          <div className="flex items-center gap-2 text-sm text-ink-2 dark:text-moon-2">
            <Stars value={4.8} />
            <span><strong className="text-ink dark:text-moon">4.8</strong> · 142 verified reviews</span>
          </div>
        </div>
        <ul className="space-y-5">
          {reviews.map((r, i) => (
            <li key={i} className="border-b border-line dark:border-line-dark pb-5 last:border-0">
              <div className="flex items-center gap-3 flex-wrap">
                <Stars value={r.stars} />
                <p className="text-sm font-medium text-ink dark:text-moon">{r.title}</p>
                <span className="text-[11px] uppercase tracking-eyebrow text-success bg-primary-soft/40 px-2 py-0.5 rounded">
                  Verified buyer
                </span>
              </div>
              <p className="mt-2 text-sm text-ink-2 dark:text-moon-2 leading-relaxed">{r.body}</p>
              <p className="mt-2 text-xs text-ink-3 dark:text-moon-3">— {r.author}, {r.when}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Related */}
      <div className="mt-20">
        <h2 className="font-serif text-3xl text-primary text-center mb-8">You may also like</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((p) => (
            <li key={p.slug}><ProductCard product={p} /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const reviews = [
  {
    stars: 5,
    title: 'Calmed my breakouts in a week',
    body: 'I have combination skin and the salicylic acid felt strong but never stripping. By day five my forehead was visibly clearer. Will repurchase.',
    author: 'Aisha K.',
    when: '3 weeks ago',
  },
  {
    stars: 5,
    title: 'Gentle but effective',
    body: 'Finally something that does not leave my cheeks tight. The fragrance-free formula is a relief — most acne masks burn me. This one does not.',
    author: 'Maya R.',
    when: '1 month ago',
  },
  {
    stars: 4,
    title: 'Good as a 2x weekly treatment',
    body: 'Not for daily use on my skin, but as a Sunday/Wednesday mask it has been part of my reset routine for two months now.',
    author: 'Hira S.',
    when: '2 months ago',
  },
]

function Stars({ value = 5 }) {
  const full = Math.round(value)
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" aria-hidden
          fill={i < full ? '#D98A7B' : 'none'}
          stroke="#D98A7B"
          strokeWidth="1.6"
        >
          <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9L12 3Z"/>
        </svg>
      ))}
    </span>
  )
}
