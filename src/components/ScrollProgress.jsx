import { useEffect, useState } from 'react'

// A 2px primary-colored progress bar fixed to the top of the viewport.
// Hides itself on routes shorter than 200vh.
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    let ticking = false

    const measure = () => {
      const docHeight = document.documentElement.scrollHeight
      const viewport = window.innerHeight
      // Only show when there's a meaningful amount of scrollable content.
      const tall = docHeight > viewport * 2
      setEnabled(tall)
      if (!tall) {
        setProgress(0)
        return
      }
      const max = Math.max(1, docHeight - viewport)
      const p = Math.min(100, Math.max(0, (window.scrollY / max) * 100))
      setProgress(p)
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        measure()
        ticking = false
      })
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    // Also recompute on layout changes (route transition, image load).
    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(measure)
      : null
    if (ro) ro.observe(document.body)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      if (ro) ro.disconnect()
    }
  }, [])

  return (
    <div
      aria-hidden
      className={`fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none transition-opacity duration-300 ${
        enabled ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className="h-full bg-primary origin-left"
        style={{
          transform: `scaleX(${progress / 100})`,
          transition: 'transform 80ms linear',
        }}
      />
    </div>
  )
}
