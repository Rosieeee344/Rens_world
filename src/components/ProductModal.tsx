import { useEffect, useState } from 'react'
import type { Product } from '../lib/database.types'

const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'400\' viewBox=\'0 0 400 400\'%3E%3Crect width=\'400\' height=\'400\' fill=\'%23f3f4f6\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-size=\'16\' fill=\'%239ca3af\'%3ENo image%3C/text%3E%3C/svg%3E'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onAddToCart: (product: Product, selectedSize?: string) => void
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined)

  // Reset size selection when product changes
  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0])
    } else {
      setSelectedSize(undefined)
    }
  }, [product])

  // Close on Escape key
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
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Product details: ${product.name}`}
    >
      {/* Modal panel */}
      <div
        className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="aspect-video bg-gray-50 overflow-hidden rounded-t-2xl">
          <img
            src={product.image_url ?? PLACEHOLDER_IMAGE}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              ;(e.currentTarget as HTMLImageElement).src = PLACEHOLDER_IMAGE
            }}
          />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-4">
          {/* Header row */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-rose-500 block mb-1">
                {product.category}
              </span>
              <h2 className="text-xl font-bold text-gray-900 leading-tight">{product.name}</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 mt-1"
              aria-label="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Price */}
          <p className="text-2xl font-bold text-gray-900">GHS {product.price.toFixed(2)}</p>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>

          {/* Size selector */}
          {hasSizes && (
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes!.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={[
                      'px-4 py-1.5 rounded-lg border text-sm font-medium transition-colors',
                      selectedSize === size
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-rose-400',
                    ].join(' ')}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          {product.in_stock ? (
            <button
              onClick={handleAdd}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
            >
              Add to Cart
            </button>
          ) : (
            <p className="text-center text-gray-400 font-medium py-2">Currently out of stock</p>
          )}
        </div>
      </div>
    </div>
  )
}
