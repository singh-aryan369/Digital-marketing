import { useLocation } from 'react-router-dom'

// RouteSkeleton renders a layout-shaped placeholder for the current route while
// the lazy-loaded chunk arrives. Lives in the main bundle so it shows instantly.
// Honors the global .skeleton class (cream-tinted shimmer, dark-aware).
export default function RouteSkeleton() {
  const { pathname } = useLocation()
  const variant = matchVariant(pathname)
  return (
    <div className="route-skeleton" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading…</span>
      {variant === 'home' && <HomeSkeleton />}
      {variant === 'products' && <ProductsSkeleton />}
      {variant === 'pdp' && <PdpSkeleton />}
      {variant === 'cart' && <CartSkeleton />}
      {variant === 'checkout' && <CheckoutSkeleton />}
      {variant === 'about' && <AboutSkeleton />}
      {variant === 'generic' && <GenericSkeleton />}
    </div>
  )
}

function matchVariant(pathname) {
  if (pathname === '/') return 'home'
  if (pathname === '/products') return 'products'
  if (pathname.startsWith('/products/')) return 'pdp'
  if (pathname === '/cart') return 'cart'
  if (pathname.startsWith('/checkout')) return 'checkout'
  if (pathname === '/about') return 'about'
  return 'generic'
}

function Bar({ w = '100%', h = 14, className = '' }) {
  return (
    <span
      className={`skeleton block rounded ${className}`}
      style={{ width: w, height: h }}
      aria-hidden
    />
  )
}

function Box({ className = '', style }) {
  return <span className={`skeleton block rounded ${className}`} style={style} aria-hidden />
}

function HomeSkeleton() {
  return (
    <>
      {/* Hero */}
      <section className="container-x grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-12 lg:py-20">
        <div className="order-2 lg:order-1 space-y-4">
          <Bar w="120px" h={12} />
          <Bar w="80%" h={48} />
          <Bar w="70%" h={48} />
          <Bar w="60%" h={48} />
          <div className="pt-4 space-y-2">
            <Bar w="90%" h={12} />
            <Bar w="80%" h={12} />
          </div>
          <div className="pt-2"><Bar w="180px" h={44} /></div>
        </div>
        <div className="order-1 lg:order-2">
          <Box className="aspect-[4/5] w-full" />
        </div>
      </section>
      {/* 3-card row */}
      <section className="container-x py-12">
        <Bar w="220px" h={28} className="mx-auto" />
        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <li key={i} className="space-y-3">
              <Box className="aspect-square w-full" />
              <Bar w="60%" h={16} className="mx-auto" />
              <Bar w="40%" h={12} className="mx-auto" />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function ProductsSkeleton() {
  return (
    <section className="container-x py-12 lg:py-16">
      <Bar w="200px" h={36} />
      <div className="mt-6 flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <Box key={i} style={{ width: 92 + i * 6, height: 32, borderRadius: 999 }} />
        ))}
      </div>
      <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <li key={i} className="bg-cream-2 dark:bg-night-2 border border-line dark:border-line-dark rounded-md p-4 space-y-3">
            <Bar w="60%" h={18} className="mx-auto" />
            <Bar w="80%" h={10} className="mx-auto" />
            <Box className="aspect-square w-full" />
            <Bar w="40%" h={14} className="mx-auto" />
            <Bar w="100px" h={32} className="mx-auto" />
          </li>
        ))}
      </ul>
    </section>
  )
}

function PdpSkeleton() {
  return (
    <section className="container-x py-12 lg:py-16">
      <Bar w="220px" h={12} />
      <div className="mt-6 grid lg:grid-cols-2 gap-10 lg:gap-14">
        <div className="space-y-4">
          <Box className="aspect-square w-full" />
          <div className="flex gap-3">
            {[0, 1, 2, 3].map((i) => (
              <Box key={i} style={{ width: 64, height: 64 }} />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <Bar w="80%" h={40} />
          <Bar w="40%" h={24} />
          <div className="space-y-2 pt-2">
            <Bar w="100%" h={12} />
            <Bar w="92%" h={12} />
            <Bar w="80%" h={12} />
          </div>
          <div className="flex gap-2 pt-4">
            {[0, 1, 2].map((i) => (
              <Box key={i} style={{ width: 64, height: 32, borderRadius: 999 }} />
            ))}
          </div>
          <div className="flex gap-3 pt-4">
            <Box style={{ width: 120, height: 44 }} />
            <Box style={{ width: 140, height: 44 }} />
          </div>
          <Bar w="100%" h={48} />
        </div>
      </div>
    </section>
  )
}

function CartSkeleton() {
  return (
    <section className="container-x py-12 lg:py-16">
      <Bar w="120px" h={32} />
      <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-10">
        <ul className="border-y border-line dark:border-line-dark divide-y divide-line dark:divide-line-dark">
          {[0, 1].map((i) => (
            <li key={i} className="py-5 flex gap-4">
              <Box style={{ width: 96, height: 96 }} />
              <div className="flex-1 space-y-2">
                <Bar w="60%" h={18} />
                <Bar w="35%" h={12} />
                <div className="flex gap-3 pt-2">
                  <Box style={{ width: 96, height: 32 }} />
                  <Box style={{ width: 60, height: 16 }} />
                </div>
              </div>
              <Bar w="80px" h={16} />
            </li>
          ))}
        </ul>
        <aside className="bg-cream-2 dark:bg-night-2 border border-line dark:border-line-dark rounded p-5 space-y-3 h-fit">
          <Bar w="50%" h={18} />
          <Bar w="100%" h={12} />
          <Bar w="100%" h={12} />
          <Bar w="100%" h={12} />
          <Box style={{ width: '100%', height: 44 }} />
        </aside>
      </div>
    </section>
  )
}

function CheckoutSkeleton() {
  return (
    <section className="container-x py-10 lg:py-14">
      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div>
          {/* stepper */}
          <div className="flex items-center gap-3">
            {[0, 1, 2].map((i) => (
              <span key={i} className="flex items-center gap-3">
                <Box style={{ width: 28, height: 28, borderRadius: 999 }} />
                <Bar w="80px" h={12} />
                {i < 2 && <Box style={{ width: 40, height: 2 }} />}
              </span>
            ))}
          </div>
          <div className="mt-8 space-y-4">
            <Bar w="180px" h={28} />
            {[0, 1].map((i) => (
              <div key={i} className="bg-cream-2 dark:bg-night-2 border border-line dark:border-line-dark rounded p-5 space-y-2">
                <Bar w="40%" h={16} />
                <Bar w="80%" h={12} />
                <Bar w="50%" h={12} />
              </div>
            ))}
            <div className="pt-6 flex justify-end">
              <Box style={{ width: 200, height: 44 }} />
            </div>
          </div>
        </div>
        <aside className="bg-cream-2 dark:bg-night-2 border border-line dark:border-line-dark rounded p-5 space-y-3 h-fit">
          <Bar w="50%" h={18} />
          <Bar w="100%" h={12} />
          <Bar w="100%" h={12} />
          <Bar w="100%" h={12} />
          <Box style={{ width: '100%', height: 44 }} />
        </aside>
      </div>
    </section>
  )
}

function AboutSkeleton() {
  return (
    <section className="container-x py-16 space-y-10">
      <Bar w="40%" h={48} className="mx-auto" />
      <Bar w="60%" h={14} className="mx-auto" />
      <Bar w="55%" h={14} className="mx-auto" />
      <Box className="aspect-[16/7] w-full" />
      <div className="grid sm:grid-cols-2 gap-10">
        <div className="space-y-3">
          <Bar w="50%" h={28} />
          <Bar w="100%" h={12} />
          <Bar w="92%" h={12} />
          <Bar w="80%" h={12} />
        </div>
        <Box className="aspect-[5/4] w-full" />
      </div>
    </section>
  )
}

function GenericSkeleton() {
  return (
    <section className="container-x py-24 flex flex-col items-center gap-4">
      <Box style={{ width: 220, height: 220, borderRadius: 12 }} />
      <Bar w="220px" h={20} />
      <Bar w="320px" h={12} />
    </section>
  )
}
