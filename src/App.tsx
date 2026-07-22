import { useState } from 'react'
import './index.css'
import { CartProvider, useCart } from './context/CartContext'
import { Navbar } from './components/Navbar'
import { ProductGrid } from './components/ProductGrid'
import { CartDrawer } from './components/CartDrawer'
import type { Product } from './lib/database.types'

// Inner component so it can access the CartContext
function StoreFront() {
  const [cartOpen, setCartOpen] = useState(false)
  const { itemCount, addItem } = useCart()

  const handleAddToCart = (product: Product, selectedSize?: string) => {
    addItem(product, selectedSize)
    setCartOpen(true)
  }

  // WhatsApp checkout is handled inside CartDrawer via the onCheckout prop
  // The CheckoutButton logic is added in the next stage
  const handleCheckout = () => {
    // Will be wired to WhatsApp redirect in the next stage
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar cartCount={itemCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <ProductGrid onAddToCart={handleAddToCart} />
      </main>

      <footer className="mt-16 py-8 border-t border-gray-100 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} PLACEHOLDER_BUSINESS_NAME. All rights reserved.
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={handleCheckout}
      />
    </div>
  )
}

function App() {
  return (
    <CartProvider>
      <StoreFront />
    </CartProvider>
  )
}

export default App
