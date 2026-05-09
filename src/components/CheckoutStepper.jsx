import { Link } from 'react-router-dom'

const steps = [
  { key: 'address', label: 'Address', to: '/checkout/address' },
  { key: 'shipping', label: 'Shipping', to: '/checkout/shipping' },
  { key: 'payment', label: 'Payment', to: '/checkout/payment' },
]

export default function CheckoutStepper({ active }) {
  const activeIndex = steps.findIndex((s) => s.key === active)
  return (
    <nav aria-label="Checkout progress">
      <ol className="flex items-center gap-3 text-sm">
        {steps.map((s, i) => {
          const status = i < activeIndex ? 'done' : i === activeIndex ? 'current' : 'todo'
          return (
            <li key={s.key} className="flex items-center gap-3">
              {status === 'done' ? (
                <Link to={s.to} className="text-primary inline-flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  {s.label}
                </Link>
              ) : status === 'current' ? (
                <span className="text-primary font-medium" aria-current="step">{s.label}</span>
              ) : (
                <span className="text-ink-3 dark:text-moon-3">{s.label}</span>
              )}
              {i < steps.length - 1 && <span className="text-ink-3 dark:text-moon-3" aria-hidden>›</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
