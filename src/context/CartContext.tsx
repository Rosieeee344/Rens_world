import { createContext, useContext, useEffect, useReducer } from 'react'
import type { ReactNode } from 'react'
import type { Product } from '../lib/database.types'

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product
  quantity: number
  selectedSize?: string
}

interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; selectedSize?: string } }
  | { type: 'REMOVE_ITEM'; payload: { id: string; selectedSize?: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; selectedSize?: string; quantity: number } }
  | { type: 'CLEAR_CART' }

interface CartContextValue {
  items: CartItem[]
  itemCount: number
  total: number
  addItem: (product: Product, selectedSize?: string) => void
  removeItem: (id: string, selectedSize?: string) => void
  updateQuantity: (id: string, selectedSize: string | undefined, quantity: number) => void
  clearCart: () => void
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Unique key for a cart line: product id + optional size */
const itemKey = (id: string, size?: string) => `${id}::${size ?? ''}`

const STORAGE_KEY = 'rens-world-cart'

function loadFromStorage(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { items: [] }
    return JSON.parse(raw) as CartState
  } catch {
    return { items: [] }
  }
}

function saveToStorage(state: CartState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage quota exceeded or private browsing — silently ignore
  }
}

// ── Reducer ───────────────────────────────────────────────────────────────────

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, selectedSize } = action.payload
      const key = itemKey(product.id, selectedSize)
      const existing = state.items.find(
        (i) => itemKey(i.product.id, i.selectedSize) === key
      )

      if (existing) {
        return {
          items: state.items.map((i) =>
            itemKey(i.product.id, i.selectedSize) === key
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        }
      }

      return {
        items: [...state.items, { product, quantity: 1, selectedSize }],
      }
    }

    case 'REMOVE_ITEM': {
      const key = itemKey(action.payload.id, action.payload.selectedSize)
      return {
        items: state.items.filter(
          (i) => itemKey(i.product.id, i.selectedSize) !== key
        ),
      }
    }

    case 'UPDATE_QUANTITY': {
      const { id, selectedSize, quantity } = action.payload
      if (quantity <= 0) {
        // Remove the item if quantity drops to 0
        const key = itemKey(id, selectedSize)
        return {
          items: state.items.filter(
            (i) => itemKey(i.product.id, i.selectedSize) !== key
          ),
        }
      }
      const key = itemKey(id, selectedSize)
      return {
        items: state.items.map((i) =>
          itemKey(i.product.id, i.selectedSize) === key
            ? { ...i, quantity }
            : i
        ),
      }
    }

    case 'CLEAR_CART':
      return { items: [] }

    default:
      return state
  }
}

// ── Context ───────────────────────────────────────────────────────────────────

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadFromStorage)

  // Persist to localStorage on every state change
  useEffect(() => {
    saveToStorage(state)
  }, [state])

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const total = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

  const value: CartContextValue = {
    items: state.items,
    itemCount,
    total,
    addItem: (product, selectedSize) =>
      dispatch({ type: 'ADD_ITEM', payload: { product, selectedSize } }),
    removeItem: (id, selectedSize) =>
      dispatch({ type: 'REMOVE_ITEM', payload: { id, selectedSize } }),
    updateQuantity: (id, selectedSize, quantity) =>
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id, selectedSize, quantity } }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
