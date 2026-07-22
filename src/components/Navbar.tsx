interface NavbarProps {
  cartCount: number
  onOpenCart: () => void
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo / Business name */}
        <a href="/" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-lg">
          {/* Placeholder logo — replace PLACEHOLDER_LOGO_URL with real image */}
          {/* <img src="PLACEHOLDER_LOGO_URL" alt="PLACEHOLDER_BUSINESS_NAME logo" className="h-9 w-auto" /> */}
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            PLACEHOLDER_BUSINESS_NAME
          </span>
        </a>

        {/* Cart button */}
        <button
          onClick={onOpenCart}
          className="relative flex items-center gap-2 text-gray-700 hover:text-rose-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-lg p-1"
          aria-label={`Open cart — ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
        >
          {/* Cart icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
            />
          </svg>

          {/* Badge */}
          {cartCount > 0 && (
            <span
              className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1"
              aria-hidden="true"
            >
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
