import './index.css'
import { Navbar } from './components/Navbar'
import { ProductGrid } from './components/ProductGrid'
import type { Product } from './lib/database.types'

function App() {
  // Cart state will be added in the next stage
  const cartCount = 0

  const handleAddToCart = (_product: Product, _selectedSize?: string) => {
    // Cart logic will be wired in the next stage
  }

  const handleOpenCart = () => {
    // Cart drawer will be wired in the next stage
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar cartCount={cartCount} onOpenCart={handleOpenCart} />

      <main>
        <ProductGrid onAddToCart={handleAddToCart} />
      </main>

      <footer className="mt-16 py-8 border-t border-gray-100 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} PLACEHOLDER_BUSINESS_NAME. All rights reserved.
      </footer>
    </div>
  )
}

export default App
