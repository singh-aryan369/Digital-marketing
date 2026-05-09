import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react'

// Reveal performs an opacity + translate fade-in. Uses IntersectionObserver
// for elements below the fold, and falls back to visible after a short
// timeout so screenshots / printed views see fully rendered content.
export default function Reveal({ children, as: Tag = 'div', className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // If element is already in/near viewport on mount, reveal immediately.
    const rect = node.getBoundingClientRect()
    const inViewportNow = rect.top < window.innerHeight + 200
    if (inViewportNow || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.05 },
    )
    io.observe(node)

    // Safety net: reveal after 1.2s even if IO never fires (some headless browsers).
    const t = setTimeout(() => setVisible(true), 1200)

    return () => {
      io.disconnect()
      clearTimeout(t)
    }
  }, [])

  const style = delay ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={style}>
      {children}
    </Tag>
  )
}

// StaggerReveal animates each direct child with an incremental transition delay
// once the wrapper enters the viewport. The wrapper element itself is fully
// transparent until trigger to avoid an early flash of unstaggered content.
export function StaggerReveal({
  children,
  as: Tag = 'div',
  className = '',
  step = 80,
  initial = 0,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight + 200 || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.05 },
    )
    io.observe(node)
    const t = setTimeout(() => setVisible(true), 1500)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [])

  const items = Children.toArray(children).filter(Boolean)

  return (
    <Tag ref={ref} className={className}>
      {items.map((child, i) => {
        const delay = initial + i * step
        const style = {
          transitionDelay: `${delay}ms`,
          ...(isValidElement(child) ? child.props.style : null),
        }
        const cls = `reveal ${visible ? 'is-visible' : ''} ${
          isValidElement(child) ? child.props.className || '' : ''
        }`
        if (isValidElement(child)) {
          return cloneElement(child, { className: cls, style, key: child.key ?? i })
        }
        return (
          <span key={i} className={cls} style={style}>{child}</span>
        )
      })}
    </Tag>
  )
}
