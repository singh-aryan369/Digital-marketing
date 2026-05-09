import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, categories } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

// Map filter slug -> tag keywords (lowercased) that should match a product's tags.
// Tags on products are mixed-case singular ("Cleanser", "Sunscreen", "Toner").
// Slugs from categories are plural / hyphenated ("cleansers", "sun-screen").
const SLUG_TO_KEYWORDS = {
  'cleansers':      ['cleanser'],
  'toners':         ['toner'],
  'serums':         ['serum'],
  'moisturizer':    ['moisturizer', 'cream', 'night'],
  'acne-treatment': ['acne', 'breakout'],
  'sun-screen':     ['sunscreen', 'spf', 'sun'],
}

function matches(product, slug) {
  if (slug === 'all') return true
  const keywords = SLUG_TO_KEYWORDS[slug] || [slug]
  const haystack = [
    ...product.tags.map((t) => t.toLowerCase()),
    product.name.toLowerCase(),
    product.tagline?.toLowerCase() || '',
  ].join(' ')
  return keywords.some((kw) => haystack.includes(kw))
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const initial = params.get('category') || 'all'
  const [filter, setFilter] = useState(initial)
  const [transitioning, setTransitioning] = useState(false)

  // Keep state in sync if URL changes from outside (e.g. pressing back).
  useEffect(() => {
    const fromUrl = params.get('category') || 'all'
    if (fromUrl !== filter) setFilter(fromUrl)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const onPick = (slug) => {
    if (slug === filter) return
    // Brief skeleton phase so the change feels deliberate, not instant.
    setTransitioning(true)
    setTimeout(() => {
      setFilter(slug)
      if (slug === 'all') {
        params.delete('category')
      } else {
        params.set('category', slug)
      }
      setParams(params, { replace: true })
      setTransitioning(false)
    }, 220)
  }

  const filtered = products.filter((p) => matches(p, filter))
  const activeCategory = categories.find((c) => c.slug === filter)

  return (
    <section className="container-x py-12 lg:py-16">
      <header className="text-center mb-10">
        <p className="eyebrow mb-2">All Products</p>
        <h1 className="font-serif text-5xl text-primary">Shop the collection</h1>
        <p className="mt-3 text-sm text-ink-2 dark:text-moon-2 max-w-md mx-auto">
          {activeCategory
            ? `Curated ${activeCategory.name.toLowerCase()} for every skin concern.`
            : 'Dermatologist-formulated skincare for every skin concern.'}
        </p>
      </header>

      <div className="flex flex-wrap gap-2 justify-center mb-10" role="tablist" aria-label="Filter products">
        {[{ slug: 'all', name: 'All' }, ...categories].map((c) => (
          <button
            key={c.slug}
            type="button"
            role="tab"
            aria-selected={filter === c.slug}
            onClick={() => onPick(c.slug)}
            className={`px-4 py-2 text-xs uppercase tracking-eyebrow rounded-full border transition-all duration-300 ease-soft active:scale-[0.97] ${
              filter === c.slug
                ? 'bg-primary text-white border-primary shadow-soft'
                : 'bg-cream-2 text-ink-2 border-line hover:border-primary hover:-translate-y-0.5 dark:bg-night-2 dark:text-moon-2 dark:border-line-dark'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <p
        className="text-center text-xs uppercase tracking-eyebrow text-ink-3 dark:text-moon-3 mb-6 transition-opacity duration-200"
        aria-live="polite"
        style={{ opacity: transitioning ? 0.4 : 1 }}
      >
        {transitioning
          ? 'Refining…'
          : `Showing ${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}`}
      </p>

      {transitioning ? (
        <ProductsSkeleton count={Math.max(3, filtered.length)} />
      ) : filtered.length === 0 ? (
        <p className="text-center text-ink-3 dark:text-moon-3">
          No products in <span className="font-medium">{activeCategory?.name || filter}</span> yet.
          {' '}<button onClick={() => onPick('all')} className="link-arrow">View all &rsaquo;</button>
        </p>
      ) : (
        <ul
          key={filter}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 grid-stagger"
        >
          {filtered.map((p, i) => (
            <li key={p.slug} className="grid-stagger-item" style={{ '--i': i }}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function ProductsSkeleton({ count = 6 }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: Math.min(6, count) }).map((_, i) => (
        <li key={i}>
          <div className="bg-cream-2 dark:bg-night-2 border border-line dark:border-line-dark rounded-md p-4">
            <div className="skeleton h-5 w-2/3 mx-auto rounded" />
            <div className="skeleton h-3 w-3/4 mx-auto rounded mt-2" />
            <div className="skeleton aspect-square mt-4 rounded-sm" />
            <div className="skeleton h-4 w-20 mx-auto mt-4 rounded" />
            <div className="skeleton h-8 w-28 mx-auto mt-3 rounded" />
          </div>
        </li>
      ))}
    </ul>
  )
}
