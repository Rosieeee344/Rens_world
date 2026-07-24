import type { Product } from '../lib/database.types'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onViewDetails: (product: Product) => void
}

const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'400\' viewBox=\'0 0 400 400\'%3E%3Cdefs%3E%3ClinearGradient id=\'g\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23fdf2f7\'/%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23f8bbd0\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'400\' height=\'400\' fill=\'url(%23g)\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'Georgia,serif\' font-size=\'18\' fill=\'%23d81b60\'%3ERens Luxe%3C/text%3E%3C/svg%3E'

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const { name, price, description, image_url, in_stock, category } = product

  return (
    <article className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-brand-100 dark:border-gray-800 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:shadow-brand-100/50 dark:hover:shadow-brand-900/50 hover:-translate-y-1">
      <button
        onClick={() => onViewDetails(product)}
        className="block aspect-square overflow-hidden bg-brand-50 dark:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        aria-label={`View details for ${name}`}
      >
        <img
          src={image_url ?? PLACEHOLDER_IMAGE}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).src = PLACEHOLDER_IMAGE
          }}
        />
      </button>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-500 dark:text-brand-400">
          {category}
        </span>

        <h2 className="font-serif text-gray-900 dark:text-white font-semibold text-base leading-snug line-clamp-2">
          {name}
        </h2>

        <p className="text-gray-400 dark:text-gray-500 text-xs leading-relaxed line-clamp-2 flex-1">{description}</p>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-brand-50 dark:border-gray-800">
          <span className="font-serif text-lg font-bold text-gray-900 dark:text-white">
            GHS {price.toFixed(2)}
          </span>

          {in_stock ? (
            <button
              onClick={() => onAddToCart(product)}
              className="bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-sm hover:shadow-md hover:shadow-brand-200 dark:hover:shadow-brand-900/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
            >
              Add to Cart
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-300 dark:text-brand-500 bg-brand-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-300 dark:bg-brand-500" />
              Sold Out
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
