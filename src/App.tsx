import { useRef, useState } from 'react'
import './index.css'
import { CartProvider, useCart } from './context/CartContext'
import { ToastProvider, useToast } from './context/ToastContext'
import { Navbar } from './components/Navbar'
import { HeroBanner } from './components/HeroBanner'
import { ProductGrid } from './components/ProductGrid'
import { CartDrawer } from './components/CartDrawer'
import type { Product } from './lib/database.types'

function StoreFront() {
  const [cartOpen, setCartOpen] = useState(false)
  const { itemCount, addItem } = useCart()
  const { showToast } = useToast()
  const catalogRef = useRef<HTMLDivElement>(null)

  const handleAddToCart = (product: Product, selectedSize?: string) => {
    addItem(product, selectedSize)
    const sizeLabel = selectedSize ? ` (${selectedSize})` : ''
    showToast(`${product.name}${sizeLabel} added to cart`)
  }

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar cartCount={itemCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <HeroBanner onShopNow={scrollToCatalog} />

        <div ref={catalogRef} className="scroll-mt-16">
          <ProductGrid onAddToCart={handleAddToCart} />
        </div>
      </main>

      <footer className="mt-16 py-8 border-t border-gray-100 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Ren&apos;s World. All rights reserved.
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}

function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <StoreFront />
      </CartProvider>
    </ToastProvider>
  )
}

export default App
