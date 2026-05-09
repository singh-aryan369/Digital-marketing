import { Link } from 'react-router-dom'
import { useRef, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { dispatch } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef(null)
  const discounted = product.originalPrice > product.price

  const onAdd = () => {
    dispatch({ type: 'ADD_ITEM', product, qty: 1 })
    setAdded(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 900)
  }

  return (
    <article className="card-product bg-cream-2 dark:bg-night-2 border border-line dark:border-line-dark rounded-md p-4 group flex flex-col">
      <Link to={`/products/${product.slug}`} className="text-center">
        <h3 className="font-serif text-xl text-ink dark:text-moon leading-snug">{product.name}</h3>
        <p className="mt-1 text-[12px] text-ink-3 dark:text-moon-3 leading-snug max-w-[22ch] mx-auto line-clamp-2">
          {product.tagline}
        </p>
        <div className="mt-4 aspect-square bg-cream dark:bg-night-3 rounded-sm overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-soft group-hover:scale-[1.04]"
          />
        </div>
      </Link>
      <div className="mt-4 flex items-baseline justify-center gap-2">
        {discounted && (
          <span className="text-ink-3 dark:text-moon-3 line-through text-sm">Rs. {product.originalPrice}</span>
        )}
        <span className="text-base font-medium text-ink dark:text-moon">Rs. {product.price}</span>
      </div>
      <button
        type="button"
        onClick={onAdd}
        aria-live="polite"
        className={`mt-3 mx-auto bg-primary hover:bg-primary-dark text-white text-xs font-medium tracking-wide px-6 py-2 rounded transition-all duration-200 ease-soft active:scale-[0.97] ${
          added ? 'btn-success-flash' : ''
        }`}
      >
        {added ? (
          <span className="inline-flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 13l4 4L19 7" />
            </svg>
            Added
          </span>
        ) : (
          'Add To Cart'
        )}
      </button>
    </article>
  )
}
