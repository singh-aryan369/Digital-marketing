import { Link } from 'react-router-dom'

export default function OrderConfirmed() {
  return (
    <section className="container-x py-24 text-center">
      <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white mb-6" aria-hidden>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </span>
      <h1 className="font-serif text-4xl text-primary">Thank you for your order</h1>
      <p className="mt-3 text-ink-2 dark:text-moon-2 max-w-md mx-auto">
        We've sent a confirmation to your email. Estimated delivery in 3–5 business days.
      </p>
      <Link to="/" className="btn-primary mt-8 inline-flex">Continue shopping</Link>
    </section>
  )
}
