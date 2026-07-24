import { useEffect, useState } from 'react'
import { supabase, supabaseConfigured } from '../lib/supabase'
import type { Product } from '../lib/database.types'
import { ProductCard } from './ProductCard'
import { ProductModal } from './ProductModal'
import { CategoryFilter } from './CategoryFilter'
import type { FilterOption } from './CategoryFilter'
import { PLACEHOLDER_PRODUCTS } from '../lib/placeholder-products'

interface ProductGridProps {
  onAddToCart: (product: Product, selectedSize?: string) => void
}

export function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<FilterOption>('all')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [useFallback, setUseFallback] = useState(false)

  useEffect(() => {
    if (!supabaseConfigured) {
      setLoading(false)
      setUseFallback(true)
      setProducts(PLACEHOLDER_PRODUCTS)
      return
    }

    async function fetchProducts() {
      setLoading(true)
      setError(null)
      setUseFallback(false)

      const query = supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (activeCategory !== 'all') {
        query.eq('category', activeCategory)
      }

      const { data, error: fetchError } = await query

      if (fetchError) {
        console.error('Supabase error:', fetchError)
        setUseFallback(true)
        setError('Showing sample products. Connect Supabase to manage your own.')
      } else if (!data || data.length === 0) {
        setUseFallback(true)
        setError('Showing sample products. Add your own via Supabase or the admin panel.')
      } else {
        setProducts(data)
        setUseFallback(false)
      }
      setLoading(false)
    }

    fetchProducts()
  }, [activeCategory])

  const displayProducts = useFallback
    ? activeCategory === 'all'
      ? PLACEHOLDER_PRODUCTS
      : PLACEHOLDER_PRODUCTS.filter((p) => p.category === activeCategory)
    : products

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Our Collection
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-md mx-auto">
          Curated pieces selected just for you
        </p>
      </div>

      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mt-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-gray-100 dark:bg-gray-800 rounded-2xl aspect-[3/4] animate-pulse"
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="text-center py-4">
          <p className="text-brand-500 dark:text-brand-400 text-xs font-medium italic">{error}</p>
        </div>
      )}

      {!loading && displayProducts.length === 0 && (
        <div className="text-center py-24">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-50 dark:bg-gray-800 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-brand-400 dark:text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">No products found in this category.</p>
        </div>
      )}

      {!loading && displayProducts.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mt-6">
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(p) => onAddToCart(p)}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
      />
    </section>
  )
}
