import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { skinConcerns } from '../data/products.js'

export default function SkinConcerns() {
  const scroller = useRef(null)
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)

  // Track which slide is roughly centered for the dot indicator.
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const items = el.children
      if (!items.length) return
      const center = el.scrollLeft + el.clientWidth / 2
      let best = 0
      let bestDist = Infinity
      for (let i = 0; i < items.length; i++) {
        const it = items[i]
        const itemCenter = it.offsetLeft + it.clientWidth / 2
        const dist = Math.abs(itemCenter - center)
        if (dist < bestDist) {
          bestDist = dist
          best = i
        }
      }
      setActive(best)
    }
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(update)
    }
    update()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Pause auto-advance when offscreen.
  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  // Auto-advance every 5s when in view & not paused & motion allowed.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !inView || paused) return
    const id = setInterval(() => {
      const el = scroller.current
      if (!el) return
      const items = el.children
      if (!items.length) return
      const next = (active + 1) % items.length
      const target = items[next]
      el.scrollTo({ left: target.offsetLeft - 8, behavior: 'smooth' })
    }, 5000)
    return () => clearInterval(id)
  }, [inView, paused, active])

  const scroll = (dir) => {
    const el = scroller.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  const goTo = (i) => {
    const el = scroller.current
    if (!el) return
    const item = el.children[i]
    if (!item) return
    el.scrollTo({ left: item.offsetLeft - 8, behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="container-x py-16 lg:py-20 relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-end justify-between mb-8">
        <div className="flex-1 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl text-primary">Shop by Skin Concerns</h2>
        </div>
        <Link to="/products" className="link-arrow shrink-0">View All <span aria-hidden>›</span></Link>
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => scroll(-1)}
          className="hidden md:inline-flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-cream border border-line text-ink hover:text-primary hover:border-primary items-center justify-center transition-colors shadow-soft dark:bg-night-2 dark:border-line-dark dark:text-moon"
        >‹</button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => scroll(1)}
          className="hidden md:inline-flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-cream dark:bg-night-3 border border-line dark:border-line-dark text-ink dark:text-moon hover:text-primary hover:border-primary items-center justify-center transition-colors shadow-soft"
        >›</button>

        <ul
          ref={scroller}
          className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2"
        >
          {skinConcerns.map((c) => (
            <li
              key={c.slug}
              className="snap-start shrink-0 w-[80%] sm:w-[45%] md:w-[28%] lg:w-[22%]"
            >
              <Link to={`/products?category=${c.target}`} className="group block">
                <div className="aspect-square bg-cream-2 dark:bg-night-2 overflow-hidden rounded-sm">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-soft"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-serif text-2xl text-ink dark:text-moon group-hover:text-primary transition-colors">{c.name}</p>
                  <span className="link-arrow mt-1 inline-block">{c.cta}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Slide navigation">
          {skinConcerns.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Go to ${c.name}`}
              onClick={() => goTo(i)}
              className={`carousel-dot ${active === i ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
