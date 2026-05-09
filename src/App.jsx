import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Layout from './components/Layout.jsx'
import RouteSkeleton from './components/RouteSkeleton.jsx'

// Per-route code splitting — each page ships its own chunk so changing routes
// only fetches what that route needs.
const Home             = lazy(() => import('./pages/Home.jsx'))
const Products         = lazy(() => import('./pages/Products.jsx'))
const ProductDetail    = lazy(() => import('./pages/ProductDetail.jsx'))
const About            = lazy(() => import('./pages/About.jsx'))
const Cart             = lazy(() => import('./pages/Cart.jsx'))
const CheckoutAddress  = lazy(() => import('./pages/CheckoutAddress.jsx'))
const CheckoutShipping = lazy(() => import('./pages/CheckoutShipping.jsx'))
const CheckoutPayment  = lazy(() => import('./pages/CheckoutPayment.jsx'))
const OrderConfirmed   = lazy(() => import('./pages/OrderConfirmed.jsx'))
const NotFound         = lazy(() => import('./pages/NotFound.jsx'))

const fallback = <RouteSkeleton />

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/"                     element={<Suspense fallback={fallback}><Home /></Suspense>} />
        <Route path="/products"             element={<Suspense fallback={fallback}><Products /></Suspense>} />
        <Route path="/products/:slug"       element={<Suspense fallback={fallback}><ProductDetail /></Suspense>} />
        <Route path="/about"                element={<Suspense fallback={fallback}><About /></Suspense>} />
        <Route path="/cart"                 element={<Suspense fallback={fallback}><Cart /></Suspense>} />
        <Route path="/checkout/address"     element={<Suspense fallback={fallback}><CheckoutAddress /></Suspense>} />
        <Route path="/checkout/shipping"    element={<Suspense fallback={fallback}><CheckoutShipping /></Suspense>} />
        <Route path="/checkout/payment"     element={<Suspense fallback={fallback}><CheckoutPayment /></Suspense>} />
        <Route path="/order-confirmed"      element={<Suspense fallback={fallback}><OrderConfirmed /></Suspense>} />
        <Route path="*"                     element={<Suspense fallback={fallback}><NotFound /></Suspense>} />
      </Route>
    </Routes>
  )
}
