import { useEffect, useState } from 'react'
import { supabase, supabaseConfigured } from '../lib/supabase'
import type { Product } from '../lib/database.types'
import { ProductCard } from './ProductCard'
import { ProductModal } from './ProductModal'
import { CategoryFilter } from './CategoryFilter'
import type { FilterOption } from './CategoryFilter'

interface ProductGridProps {
  onAddToCart: (product: Product, selectedSize?: string) => void
}

export function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<FilterOption>('all')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  useEffect(() => {
    // Don't attempt a real fetch if Supabase isn't configured
    if (!supabaseConfigured) {
      setLoading(false)
      setError('Supabase is not configured yet. Add your credentials to .env to load products.')
      return
    }

    async function fetchProducts() {
      setLoading(true)
      setError(null)

      const query = supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (activeCategory !== 'all') {
        query.eq('category', activeCategory)
      }

      const { data, error: fetchError } = await query

      if (fetchError) {
        setError('Failed to load products. Please try again later.')
        console.error('Supabase error:', fetchError)
      } else {
        setProducts(data ?? [])
      }
      setLoading(false)
    }

    fetchProducts()
  }, [activeCategory])

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-6">
      {/* Category tabs */}
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

      {/* Loading state */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-gray-100 rounded-2xl aspect-[3/4] animate-pulse"
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      {/* Error / not-configured state */}
      {!loading && error && (
        <div className="text-center py-16">
          <p className="text-gray-400 font-medium max-w-sm mx-auto">{error}</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && products.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">No products found in this category.</p>
        </div>
      )}

      {/* Product grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(p) => onAddToCart(p)}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>
      )}

      {/* Product detail modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
      />
    </section>
  )
}
