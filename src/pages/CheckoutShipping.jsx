import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import CheckoutStepper from '../components/CheckoutStepper.jsx'

const methods = [
  { value: 'free', label: 'Free', desc: 'Regular Shipment' },
  { value: 'priority', label: '$8.50', desc: 'Priority Shipping' },
  { value: 'schedule', label: 'Schedule', desc: 'Choose a date that works for you.' },
]

export default function CheckoutShipping() {
  const { state, dispatch } = useCart()
  const navigate = useNavigate()

  return (
    <section className="container-x py-10 lg:py-14">
      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div>
          <CheckoutStepper active="shipping" />

          <div className="mt-8">
            <h2 className="font-serif text-2xl text-primary">Shipping</h2>
            <p className="text-xs uppercase tracking-eyebrow text-ink-3 dark:text-moon-3 mt-4 mb-3">Shipment Method</p>
            <ul className="space-y-3" role="radiogroup" aria-label="Shipment method">
              {methods.map((m) => (
                <li key={m.value}>
                  <label className={`card flex items-center gap-4 p-4 cursor-pointer ${state.shipping === m.value ? 'border-primary' : ''}`}>
                    <input
                      type="radio"
                      name="shipping"
                      value={m.value}
                      checked={state.shipping === m.value}
                      onChange={() => dispatch({ type: 'SET_SHIPPING', value: m.value })}
                      className="accent-primary"
                    />
                    <span className="text-sm">
                      <span className="font-medium text-ink dark:text-moon mr-3">{m.label}</span>
                      <span className="text-ink-2 dark:text-moon-2">{m.desc}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>

            <div className="pt-8 flex justify-between">
              <button type="button" onClick={() => navigate('/checkout/address')} className="btn-ghost">Back</button>
              <button type="button" onClick={() => navigate('/checkout/payment')} className="btn-primary">Continue to Payment</button>
            </div>
          </div>
        </div>

        <OrderSummary
          ctaLabel="Continue to Payment"
          onCta={() => navigate('/checkout/payment')}
        />
      </div>
    </section>
  )
}
