import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import OrderSummary from '../components/OrderSummary.jsx'

export default function Cart() {
  const { state, dispatch, totals } = useCart()
  const navigate = useNavigate()

  if (state.items.length === 0) {
    return (
      <section className="container-x py-20 text-center">
        <svg
          viewBox="0 0 200 160"
          width="180"
          height="144"
          className="mx-auto mb-6"
          aria-hidden
        >
          <ellipse cx="100" cy="142" rx="70" ry="6" fill="#F5EBE3" />
          <path
            d="M50 60 L70 50 L130 50 L150 60 L142 130 Q140 142 128 142 L72 142 Q60 142 58 130 Z"
            fill="#F8DDD4"
            stroke="#D98A7B"
            strokeWidth="1.5"
          />
          <path
            d="M70 60 Q70 38 100 38 Q130 38 130 60"
            fill="none"
            stroke="#D98A7B"
            strokeWidth="1.5"
          />
          <circle cx="82" cy="80" r="6" fill="#D98A7B" opacity="0.6" />
          <circle cx="118" cy="80" r="6" fill="#D98A7B" opacity="0.6" />
          <path
            d="M85 100 Q100 110 115 100"
            stroke="#B86A5C"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        <h1 className="font-serif text-4xl text-primary">Your cart is empty</h1>
        <p className="mt-3 text-ink-2 dark:text-moon-2 max-w-md mx-auto">
          Build a routine you'll actually keep. Browse cleansers, serums, and SPF
          formulated for every skin type.
        </p>
        <Link to="/products" className="btn-primary mt-6 inline-flex">Continue shopping</Link>
      </section>
    )
  }

  return (
    <section className="container-x py-12 lg:py-16">
      <div className="flex items-baseline gap-4 mb-8">
        <h1 className="font-serif text-4xl text-primary">Cart</h1>
        <span className="text-xs uppercase tracking-eyebrow text-ink-3 dark:text-moon-3">{totals.count} ITEMS</span>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div>
          <ul className="divide-y divide-line border-y border-line dark:border-line-dark">
            {state.items.map((item) => (
              <li key={item.key} className="py-5 flex gap-4">
                <Link to={`/products/${item.slug}`} className="w-24 h-24 rounded bg-cream-2 dark:bg-night-2 overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item.slug}`} className="font-serif text-lg text-ink dark:text-moon hover:text-primary">{item.name}</Link>
                  <p className="text-xs text-ink-3 dark:text-moon-3 mt-1">Size: {item.size}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center border border-line dark:border-line-dark rounded">
                      <button type="button" aria-label="Decrease quantity" onClick={() => dispatch({ type: 'SET_QTY', key: item.key, qty: item.qty - 1 })} className="w-8 h-8 text-ink dark:text-moon hover:text-primary">−</button>
                      <span className="w-8 text-center text-sm">{item.qty}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => dispatch({ type: 'SET_QTY', key: item.key, qty: item.qty + 1 })} className="w-8 h-8 text-ink dark:text-moon hover:text-primary">+</button>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'REMOVE_ITEM', key: item.key })}
                      className="text-xs text-sale hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-ink dark:text-moon font-medium">Rs. {(item.price * item.qty).toFixed(0)}/-</p>
                  {item.originalPrice > item.price && (
                    <p className="text-xs text-ink-3 dark:text-moon-3 line-through">Rs. {(item.originalPrice * item.qty).toFixed(0)}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div role="note" className="mt-6 flex items-center gap-2 text-xs bg-primary-soft text-primary-dark px-4 py-3 rounded">
            <span aria-hidden>%</span>
            <span>10% Instant Discount with Federal Bank Debit Cards on a min spend of $150. TCA</span>
          </div>
        </div>

        <OrderSummary
          ctaLabel="Proceed to Checkout"
          onCta={() => navigate('/checkout/address')}
        />
      </div>
    </section>
  )
}
