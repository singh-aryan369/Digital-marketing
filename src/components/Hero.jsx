import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (!img) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    let raf = 0
    let lastY = -1

    const update = () => {
      raf = 0
      const y = window.scrollY
      if (y === lastY) return
      lastY = y
      // Translate at most 40px upward over the first 600px of scroll.
      const offset = -Math.min(40, y * (40 / 600))
      img.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="bg-cream dark:bg-night transition-colors">
      <div className="container-x grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-12 lg:py-20">
        <div className="order-2 lg:order-1 hero-copy">
          <p className="eyebrow mb-4">Skinvia · Est. 2018</p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-primary leading-[1.05] tracking-tight">
            Care for your skin,<br />
            care for your<br />
            beauty.
          </h1>
          <p className="mt-6 max-w-md text-ink-2 dark:text-moon-2 text-base leading-relaxed">
            Dermatologist-formulated skincare, made for every skin concern.
            Soft on skin, serious about results.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <Link to="/products" className="btn-primary">Shop the collection</Link>
            <button
              type="button"
              aria-label="Watch our story"
              className="w-11 h-11 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors inline-flex items-center justify-center"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7Z"/></svg>
            </button>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-cream-2 dark:bg-night-2">
            <img
              ref={imgRef}
              src="/images/hero-model.jpg"
              alt="Model with smooth radiant skin holding her face"
              className="w-full h-full object-cover hero-img will-change-transform"
              width="1200"
              height="1500"
              style={{ transform: 'translate3d(0, 0, 0) scale(1.04)' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
