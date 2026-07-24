import { useEffect, useState } from 'react'
import type { Product } from '../lib/database.types'

const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'400\' viewBox=\'0 0 400 400\'%3E%3Cdefs%3E%3ClinearGradient id=\'g\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23fdf2f7\'/%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23f8bbd0\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'400\' height=\'400\' fill=\'url(%23g)\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'Georgia,serif\' font-size=\'18\' fill=\'%23d81b60\'%3ERens Luxe%3C/text%3E%3C/svg%3E'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onAddToCart: (product: Product, selectedSize?: string) => void
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0])
    } else {
      setSelectedSize(undefined)
    }
  }, [product])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  if (!product) return null

  const hasSizes = product.sizes && product.sizes.length > 0

  const handleAdd = () => {
    onAddToCart(product, hasSizes ? selectedSize : undefined)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Product details: ${product.name}`}
    >
      <div
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-[fadeSlideUp_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-square bg-brand-50 dark:bg-gray-800 overflow-hidden rounded-t-2xl">
          <img
            src={product.image_url ?? PLACEHOLDER_IMAGE}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              ;(e.currentTarget as HTMLImageElement).src = PLACEHOLDER_IMAGE
            }}
          />
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-brand-400 block mb-1">
                {product.category}
              </span>
              <h2 className="font-serif text-2xl font-bold text-gray-900 dark:text-white leading-tight">{product.name}</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors flex-shrink-0 mt-1"
              aria-label="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <p className="font-serif text-3xl font-bold text-gray-900 dark:text-white">GHS {product.price.toFixed(2)}</p>

          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{product.description}</p>

          {hasSizes && (
            <div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes!.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={[
                      'px-4 py-1.5 rounded-lg border text-sm font-medium transition-all',
                      selectedSize === size
                        ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-200 dark:shadow-brand-900/50'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-brand-400 dark:hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400',
                    ].join(' ')}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.in_stock ? (
            <button
              onClick={handleAdd}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-brand-200 dark:shadow-brand-900/50 hover:shadow-xl hover:shadow-brand-300 dark:hover:shadow-brand-900/70 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
            >
              Add to Cart
            </button>
          ) : (
            <p className="text-center text-brand-400 dark:text-brand-500 font-medium py-3 bg-brand-50 dark:bg-gray-800 rounded-xl">Currently out of stock</p>
          )}
        </div>
      </div>
    </div>
  )
}
