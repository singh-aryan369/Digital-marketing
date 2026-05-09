import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

const VALID_COUPONS = {
  GLOW10: { type: 'percent', value: 10, label: 'GLOW10 (-10%)' },
  WELCOME: { type: 'flat', value: 100, label: 'WELCOME (-Rs. 100)' },
}

function formatDeliveryDate(daysFromNow = 5) {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function OrderSummary({ ctaLabel, onCta, hideCoupon = false }) {
  const { totals } = useCart()
  const [coupon, setCoupon] = useState('')
  const [applied, setApplied] = useState(null) // null | { code, label, value }
  const [error, setError] = useState('')

  const fmt = (n) => `Rs. ${n.toFixed(0)}/-`

  const couponDeduction = !applied
    ? 0
    : applied.type === 'percent'
      ? Math.round((totals.price - totals.discount) * (applied.value / 100))
      : applied.value
  const finalTotal = Math.max(0, totals.total - couponDeduction)

  const submitCoupon = (e) => {
    e.preventDefault()
    const code = coupon.trim().toUpperCase()
    if (!code) return
    const match = VALID_COUPONS[code]
    if (!match) {
      setError('Coupon not recognised')
      setApplied(null)
      return
    }
    setError('')
    setApplied({ code, ...match })
  }

  return (
    <aside className="card p-6 lg:sticky lg:top-28">
      <h2 className="font-serif text-2xl text-primary mb-5">Order Summary</h2>
      <dl className="space-y-3 text-sm">
        <Row label="Price" value={fmt(totals.price)} />
        <Row
          label="Discount"
          value={`-${fmt(totals.discount)}`}
          valueClass={totals.discount > 0 ? 'text-sale' : 'text-ink-3'}
        />
        <Row
          label="Shipping"
          value={totals.shipping === 0 ? 'Free' : fmt(totals.shipping)}
          valueClass={totals.shipping === 0 ? 'text-success' : ''}
        />
        {applied && (
          <Row
            label={`Coupon (${applied.code})`}
            value={`-${fmt(couponDeduction)}`}
            valueClass="text-success"
          />
        )}
        <div className="border-t border-line dark:border-line-dark pt-3" />
        <Row label="TOTAL" value={fmt(finalTotal)} bold />
        <Row label="Estimated Delivery by" value={formatDeliveryDate(5)} valueClass="text-ink-3" />
      </dl>

      {!hideCoupon && (
        <>
          <form
            onSubmit={submitCoupon}
            className="mt-5 flex bg-cream dark:bg-night border border-line dark:border-line-dark rounded overflow-hidden"
          >
            <label htmlFor="coupon" className="sr-only">Coupon code</label>
            <input
              id="coupon"
              value={coupon}
              onChange={(e) => { setCoupon(e.target.value); setError('') }}
              placeholder="Coupon Code"
              className="flex-1 px-3 py-2 text-sm outline-none bg-transparent"
            />
            <button
              type="submit"
              className="px-3 text-primary hover:bg-primary-soft transition-colors"
              aria-label="Apply coupon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 12 4 4v16Z"/></svg>
            </button>
          </form>
          {error && <p className="mt-2 text-xs text-sale" role="alert">{error}</p>}
          {applied && (
            <p className="mt-2 text-xs text-success" role="status">{applied.label} applied</p>
          )}
          <p className="mt-3 text-[11px] text-ink-3 dark:text-moon-3 leading-snug">
            Try <span className="font-medium text-ink-2 dark:text-moon-2">GLOW10</span> for 10% off your first order.
          </p>
        </>
      )}

      {ctaLabel && (
        <button type="button" onClick={onCta} className="btn-primary w-full mt-5">
          {ctaLabel}
        </button>
      )}
    </aside>
  )
}

function Row({ label, value, valueClass = '', bold = false }) {
  return (
    <div className="flex justify-between">
      <dt className={`text-ink-3 dark:text-moon-3 ${bold ? 'text-ink font-medium uppercase tracking-eyebrow text-xs' : ''}`}>{label}</dt>
      <dd className={`${bold ? 'text-ink font-medium' : 'text-ink-2'} ${valueClass}`}>{value}</dd>
    </div>
  )
}
