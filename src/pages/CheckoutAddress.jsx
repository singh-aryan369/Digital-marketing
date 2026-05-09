import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import CheckoutStepper from '../components/CheckoutStepper.jsx'

export default function CheckoutAddress() {
  const { state, dispatch } = useCart()
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  const selected = state.addresses.find((a) => a.selected)?.id

  return (
    <section className="container-x py-10 lg:py-14">
      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div>
          <CheckoutStepper active="address" />

          <div className="mt-8 space-y-4">
            <h2 className="font-serif text-2xl text-primary">Address</h2>
            <ul className="space-y-3">
              {state.addresses.map((addr) => (
                <li key={addr.id}>
                  <label className={`card flex items-start gap-4 p-5 cursor-pointer ${selected === addr.id ? 'border-primary' : ''}`}>
                    <input
                      type="radio"
                      name="address"
                      checked={selected === addr.id}
                      onChange={() => dispatch({ type: 'SELECT_ADDRESS', id: addr.id })}
                      className="mt-1 accent-primary"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-ink dark:text-moon">{addr.label}</span>
                        <span className="text-[10px] tracking-eyebrow uppercase border border-primary text-primary px-2 py-0.5 rounded">{addr.type}</span>
                      </div>
                      <p className="text-sm text-ink-2 dark:text-moon-2 mt-1">{addr.line}</p>
                      <p className="text-sm text-ink-3 dark:text-moon-3 mt-1">Contact: <span className="text-ink-2 dark:text-moon-2">{addr.contact}</span></p>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <button type="button" className="text-primary hover:underline">Edit</button>
                      <span className="text-ink-3 dark:text-moon-3">|</span>
                      <button type="button" className="text-sale hover:underline">Remove</button>
                    </div>
                  </label>
                </li>
              ))}
            </ul>

            {!adding ? (
              <button type="button" onClick={() => setAdding(true)} className="link-arrow">
                <span className="text-lg leading-none">+</span> Add New Address
              </button>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setAdding(false) }}
                className="card p-5 grid sm:grid-cols-2 gap-4"
                aria-label="New address"
              >
                <Field id="addr-name" label="Full name" />
                <Field id="addr-phone" label="Phone" type="tel" />
                <Field id="addr-line1" label="Address line" full />
                <Field id="addr-city" label="City" />
                <Field id="addr-zip" label="ZIP" />
                <div className="sm:col-span-2 flex justify-end gap-3">
                  <button type="button" onClick={() => setAdding(false)} className="btn-ghost">Cancel</button>
                  <button type="submit" className="btn-primary">Save address</button>
                </div>
              </form>
            )}

            <div className="pt-6 flex justify-end">
              <button
                type="button"
                onClick={() => navigate('/checkout/shipping')}
                className="btn-primary"
              >
                Continue to Shipping
              </button>
            </div>
          </div>
        </div>

        <OrderSummary
          ctaLabel="Continue to Shipping"
          onCta={() => navigate('/checkout/shipping')}
        />
      </div>
    </section>
  )
}

function Field({ id, label, type = 'text', full = false }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="block text-xs uppercase tracking-eyebrow text-ink-3 dark:text-moon-3 mb-1">{label}</label>
      <input id={id} type={type} required className="w-full bg-cream dark:bg-night-3 border border-line dark:border-line-dark rounded px-3 py-2 text-sm focus:border-primary outline-none transition-colors" />
    </div>
  )
}
