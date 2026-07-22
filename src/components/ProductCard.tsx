import type { Product } from '../lib/database.types'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onViewDetails: (product: Product) => void
}

const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'400\' viewBox=\'0 0 400 400\'%3E%3Crect width=\'400\' height=\'400\' fill=\'%23f3f4f6\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-size=\'16\' fill=\'%239ca3af\'%3ENo image%3C/text%3E%3C/svg%3E'

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const { name, price, description, image_url, in_stock, category } = product

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col transition-shadow hover:shadow-md">
      {/* Product image */}
      <button
        onClick={() => onViewDetails(product)}
        className="block aspect-square overflow-hidden bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        aria-label={`View details for ${name}`}
      >
        <img
          src={image_url ?? PLACEHOLDER_IMAGE}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).src = PLACEHOLDER_IMAGE
          }}
        />
      </button>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        {/* Category badge */}
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-500">
          {category}
        </span>

        {/* Name */}
        <h2 className="text-gray-900 font-semibold text-base leading-snug line-clamp-2">
          {name}
        </h2>

        {/* Short description */}
        <p className="text-gray-500 text-sm line-clamp-2 flex-1">{description}</p>

        {/* Price + CTA row */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-lg font-bold text-gray-900">
            GHS {price.toFixed(2)}
          </span>

          {in_stock ? (
            <button
              onClick={() => onAddToCart(product)}
              className="bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
            >
              Add to Cart
            </button>
          ) : (
            <span className="text-sm text-gray-400 font-medium">Out of stock</span>
          )}
        </div>
      </div>
    </article>
  )
}
