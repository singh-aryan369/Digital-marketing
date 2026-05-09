import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import CheckoutStepper from '../components/CheckoutStepper.jsx'

export default function CheckoutPayment() {
  const { state, dispatch } = useCart()
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)
  const [placing, setPlacing] = useState(false)

  const placeOrder = () => {
    if (placing) return
    setPlacing(true)
    setTimeout(() => {
      dispatch({ type: 'CLEAR_CART' })
      navigate('/order-confirmed')
    }, 350)
  }

  return (
    <section className="container-x py-10 lg:py-14">
      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div>
          <CheckoutStepper active="payment" />

          <div className="mt-8">
            <h2 className="font-serif text-2xl text-primary">Payment</h2>
            <p className="text-xs uppercase tracking-eyebrow text-ink-3 dark:text-moon-3 mt-4 mb-3">Payment Method</p>

            <ul className="space-y-3" role="radiogroup" aria-label="Payment method">
              {state.cards.map((c) => (
                <li key={c.id}>
                  <label className={`card flex items-center gap-4 p-4 cursor-pointer ${state.payment === c.id ? 'border-primary' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={state.payment === c.id}
                      onChange={() => dispatch({ type: 'SET_PAYMENT', value: c.id })}
                      className="accent-primary"
                    />
                    <CardMark brand={c.brand} />
                    <span className="text-sm flex-1">— {c.last4}</span>
                    <span className="text-xs text-ink-3 dark:text-moon-3">Expires {c.expires}</span>
                  </label>
                </li>
              ))}
            </ul>

            {!adding ? (
              <button type="button" onClick={() => setAdding(true)} className="link-arrow mt-4 inline-flex">
                <span className="text-lg leading-none">+</span> Add Payment method
              </button>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setAdding(false) }}
                className="card p-5 grid sm:grid-cols-2 gap-4 mt-4"
                aria-label="Add payment method"
              >
                <Field id="card-name" label="Cardholder name" full />
                <Field id="card-number" label="Card number" />
                <Field id="card-exp" label="Expiry (MM/YY)" />
                <Field id="card-cvc" label="CVC" />
                <div className="sm:col-span-2 flex justify-end gap-3">
                  <button type="button" onClick={() => setAdding(false)} className="btn-ghost">Cancel</button>
                  <button type="submit" className="btn-primary">Save card</button>
                </div>
              </form>
            )}

            <div className="pt-8 flex justify-between">
              <button type="button" onClick={() => navigate('/checkout/shipping')} className="btn-ghost">Back</button>
              <button
                type="button"
                onClick={placeOrder}
                disabled={placing}
                className={`btn-primary ${placing ? 'btn-success-flash pointer-events-none' : ''}`}
              >
                {placing ? (
                  <span className="inline-flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Confirming…
                  </span>
                ) : 'Place Order'}
              </button>
            </div>
          </div>
        </div>

        <OrderSummary ctaLabel="Place Order" onCta={placeOrder} />
      </div>
    </section>
  )
}

function CardMark({ brand }) {
  if (brand === 'visa') {
    return (
      <span
        className="inline-flex items-center justify-center w-12 h-7 rounded bg-cream dark:bg-cream border border-line text-[#1A1F71] font-sans font-extrabold italic tracking-tighter text-[13px]"
        aria-label="Visa"
      >
        VISA
      </span>
    )
  }
  // mastercard
  return (
    <span
      className="inline-flex items-center justify-center w-12 h-7 rounded bg-cream dark:bg-cream border border-line relative"
      aria-label="Mastercard"
    >
      <svg viewBox="0 0 36 24" width="32" height="20" aria-hidden>
        <circle cx="14" cy="12" r="7" fill="#EB001B" />
        <circle cx="22" cy="12" r="7" fill="#F79E1B" fillOpacity="0.9" />
        <path
          d="M18 6.5a7 7 0 0 1 0 11 7 7 0 0 1 0-11Z"
          fill="#FF5F00"
        />
      </svg>
    </span>
  )
}

function Field({ id, label, full = false }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="block text-xs uppercase tracking-eyebrow text-ink-3 dark:text-moon-3 mb-1">{label}</label>
      <input id={id} type="text" required className="w-full bg-cream dark:bg-night-3 border border-line dark:border-line-dark text-ink dark:text-moon rounded px-3 py-2 text-sm focus:border-primary outline-none transition-colors" />
    </div>
  )
}
