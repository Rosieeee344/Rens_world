import { useState } from 'react'
import './index.css'
import { CartProvider, useCart } from './context/CartContext'
import { ToastProvider, useToast } from './context/ToastContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { Navbar } from './components/Navbar'
import { HeroBanner } from './components/HeroBanner'
import { ProductGrid } from './components/ProductGrid'
import { CartDrawer } from './components/CartDrawer'
import { AdminLogin } from './components/AdminLogin'
import { AdminPage } from './components/AdminPage'
import type { Product } from './lib/database.types'

type Page = 'store' | 'admin'

function StoreFront() {
  const [cartOpen, setCartOpen] = useState(false)
  const { itemCount, addItem } = useCart()
  const { showToast } = useToast()
  const { theme, toggle } = useTheme()

  const handleAddToCart = (product: Product, selectedSize?: string) => {
    addItem(product, selectedSize)
    const sizeLabel = selectedSize ? ` (${selectedSize})` : ''
    showToast(`${product.name}${sizeLabel} added to cart`)
  }

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-[#faf9f7] dark:bg-[#0f0f12] transition-colors">
      <Navbar cartCount={itemCount} onOpenCart={() => setCartOpen(true)} theme={theme} onToggleTheme={toggle} />

      <main>
        <HeroBanner onShopNow={scrollToCatalog} />

        <div id="catalog" className="scroll-mt-16">
          <ProductGrid onAddToCart={handleAddToCart} />
        </div>
      </main>

      <footer className="mt-20 py-10 border-t border-brand-100 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-brand-500" aria-hidden="true" />
            <span className="font-serif text-lg font-bold text-gray-900 dark:text-white italic">Rens Luxe</span>
          </div>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Rens Luxe. All rights reserved.
          </p>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}

function App() {
  const [page, setPage] = useState<Page>(() => {
    if (window.location.hash === '#admin') return 'admin'
    return 'store'
  })
  const [adminAuthed, setAdminAuthed] = useState(false)

  const navigate = (p: Page) => {
    if (p === 'admin') {
      window.location.hash = 'admin'
    } else {
      window.location.hash = ''
    }
    setPage(p)
    if (p === 'store') setAdminAuthed(false)
  }

  if (page === 'admin') {
    if (!adminAuthed) {
      return <AdminLogin onLogin={() => setAdminAuthed(true)} />
    }
    return <AdminPage onLogout={() => navigate('store')} />
  }

  return (
    <ThemeProvider>
      <ToastProvider>
        <CartProvider>
          <StoreFront />
        </CartProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}

export default App
