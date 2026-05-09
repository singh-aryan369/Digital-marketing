import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

const initialState = {
  items: [],
  addresses: [
    {
      id: 'addr-1',
      label: 'Lorem Ipsum',
      type: 'HOME',
      line: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      contact: '(636) 351-0310',
      selected: true,
    },
    {
      id: 'addr-2',
      label: 'IndiaTech',
      type: 'OFFICE',
      line: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      contact: '(636) 351-0310',
      selected: false,
    },
  ],
  shipping: 'free',
  payment: 'card-1',
  cards: [
    { id: 'card-1', brand: 'visa', last4: '6754', expires: '06/2021' },
    { id: 'card-2', brand: 'mastercard', last4: '5643', expires: '11/2025' },
  ],
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, qty = 1, size } = action
      const key = `${product.slug}::${size || product.sizes?.[0] || 'default'}`
      const existing = state.items.find((i) => i.key === key)
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.key === key ? { ...i, qty: i.qty + qty } : i,
          ),
        }
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            key,
            slug: product.slug,
            name: product.name,
            image: product.image,
            price: product.price,
            originalPrice: product.originalPrice,
            size: size || product.sizes?.[0] || 'default',
            qty,
          },
        ],
      }
    }
    case 'SET_QTY': {
      return {
        ...state,
        items: state.items
          .map((i) => (i.key === action.key ? { ...i, qty: Math.max(0, action.qty) } : i))
          .filter((i) => i.qty > 0),
      }
    }
    case 'REMOVE_ITEM': {
      return { ...state, items: state.items.filter((i) => i.key !== action.key) }
    }
    case 'SELECT_ADDRESS': {
      return {
        ...state,
        addresses: state.addresses.map((a) => ({ ...a, selected: a.id === action.id })),
      }
    }
    case 'SET_SHIPPING': {
      return { ...state, shipping: action.value }
    }
    case 'SET_PAYMENT': {
      return { ...state, payment: action.value }
    }
    case 'CLEAR_CART': {
      return { ...state, items: [] }
    }
    case 'HYDRATE': {
      return { ...state, ...action.state }
    }
    default:
      return state
  }
}

function init() {
  if (typeof window === 'undefined') return initialState
  try {
    const raw = localStorage.getItem('skinvia-cart')
    if (!raw) return initialState
    const saved = JSON.parse(raw)
    return { ...initialState, ...saved }
  } catch {
    return initialState
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init)

  useEffect(() => {
    try {
      localStorage.setItem('skinvia-cart', JSON.stringify(state))
    } catch {}
  }, [state])

  const totals = useMemo(() => {
    const price = state.items.reduce((sum, i) => sum + i.originalPrice * i.qty, 0)
    const discount = state.items.reduce(
      (sum, i) => sum + (i.originalPrice - i.price) * i.qty,
      0,
    )
    const shippingCost = state.shipping === 'priority' ? 8.5 : 0
    const total = price - discount + shippingCost
    return { price, discount, shipping: shippingCost, total, count: state.items.reduce((s, i) => s + i.qty, 0) }
  }, [state.items, state.shipping])

  const value = useMemo(() => ({ state, dispatch, totals }), [state, totals])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
