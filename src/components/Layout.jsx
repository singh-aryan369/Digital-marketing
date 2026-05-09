import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import ScrollProgress from './ScrollProgress.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-cream dark:bg-night transition-colors duration-300">
      <a className="skip-to-content" href="#main">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main" className="flex-1">
        <div key={pathname} className="route-fade-in">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
