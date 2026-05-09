import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

export default function Navbar() {
  const { totals } = useCart()
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [search, setSearch] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItem = ({ isActive }) =>
    `nav-link text-sm transition-colors ${
      isActive
        ? 'text-primary is-active'
        : 'text-ink hover:text-primary dark:text-moon dark:hover:text-primary-soft'
    }`

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ease-soft ${
        scrolled
          ? 'bg-cream/85 dark:bg-night/85 backdrop-blur-md border-b border-line dark:border-line-dark shadow-soft'
          : 'bg-cream/95 dark:bg-night/95 backdrop-blur'
      }`}
    >
      <div className="bg-primary text-white text-center text-[12px] tracking-eyebrow uppercase py-2 px-4">
        Free shipping on orders over Rs. 500 · 30-day returns · Dermatologist-formulated
      </div>
      <div
        className={`container-x flex items-center justify-between transition-all duration-300 ease-soft ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        <Link to="/" className="flex flex-col leading-none" aria-label="Skinvia home">
          <span className={`font-serif text-primary tracking-tight transition-all duration-300 ease-soft ${scrolled ? 'text-2xl' : 'text-3xl'}`}>Skinvia</span>
          <span className={`text-[11px] text-ink-3 dark:text-moon-3 tracking-wide italic mt-[2px] transition-opacity duration-300 ${scrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>The perfect skin</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
          <NavLink to="/" end className={navItem}>Home</NavLink>
          <NavLink to="/products" className={navItem}>Products</NavLink>
          <NavLink to="/about" className={navItem}>About</NavLink>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to day theme' : 'Switch to night theme'}
            aria-pressed={theme === 'dark'}
            className="p-2 text-ink hover:text-primary dark:text-moon dark:hover:text-primary-soft transition-colors"
            title={theme === 'dark' ? 'Day mode' : 'Night mode'}
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearch((v) => !v)}
            className="p-2 text-ink hover:text-primary dark:text-moon dark:hover:text-primary-soft transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
          <Link to="/cart" aria-label={`Cart, ${totals.count} items`} className="relative p-2 text-ink hover:text-primary dark:text-moon dark:hover:text-primary-soft transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {totals.count > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] rounded-full min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center">
                {totals.count}
              </span>
            )}
          </Link>
        </div>
      </div>
      {search && (
        <div className="container-x pb-4 -mt-2">
          <input
            type="search"
            autoFocus
            placeholder="Search for serums, cleansers, masks…"
            className="w-full bg-cream border border-line rounded px-4 py-3 text-sm focus:border-primary outline-none transition-colors dark:bg-night-2 dark:border-line-dark dark:text-moon"
          />
        </div>
      )}
    </header>
  )
}
