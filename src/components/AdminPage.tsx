import { useEffect, useRef, useState } from 'react'
import { supabase, supabaseConfigured } from '../lib/supabase'
import { supabaseAdmin, adminConfigured } from '../lib/admin-supabase'
import type { Product, Category, Database } from '../lib/database.types'

interface AdminPageProps {
  onLogout: () => void
}

const CATEGORIES: Category[] = ['bags', 'dresses', 'hygiene']

const EMPTY_FORM = {
  name: '',
  category: 'bags' as Category,
  price: '',
  description: '',
  image_url: '',
  sizes: '',
  in_stock: true,
}

export function AdminPage({ onLogout }: AdminPageProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(EMPTY_FORM)
  const [adding, setAdding] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)
  const [showForm, setShowForm] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [uploadProgress, setUploadProgress] = useState('')

  const showMsg = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const fetchProducts = async () => {
    if (!supabaseConfigured) {
      setLoading(false)
      return
    }
    setLoading(true)
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      showMsg('Failed to fetch products: ' + error.message, 'error')
    } else {
      setProducts(data ?? [])
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleImageUpload = async (file: File) => {
    if (!adminConfigured) {
      showMsg('Service key not configured.', 'error')
      return null
    }

    const ext = file.name.split('.').pop()?.toLowerCase()
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

    setUploading(true)
    setUploadProgress('Uploading...')

    const { data, error } = await (supabaseAdmin as any)
      .storage
      .from('product-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      })

    setUploading(false)
    setUploadProgress('')

    if (error) {
      showMsg('Upload failed: ' + error.message, 'error')
      return null
    }

    const { data: urlData } = (supabaseAdmin as any)
      .storage
      .from('product-images')
      .getPublicUrl(data.path)

    return urlData.publicUrl as string
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
    if (!allowed.includes(file.type)) {
      showMsg('Only JPEG, PNG, WebP, GIF, and SVG images are allowed.', 'error')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      showMsg('Image must be under 5 MB.', 'error')
      return
    }

    const url = await handleImageUpload(file)
    if (url) {
      setForm({ ...form, image_url: url })
      showMsg('Image uploaded!', 'success')
    }

    if (fileRef.current) fileRef.current.value = ''
  }

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!adminConfigured) {
      showMsg('Service key not configured. Add VITE_SUPABASE_SERVICE_KEY to .env.', 'error')
      return
    }

    const price = parseFloat(form.price)
    if (!form.name || isNaN(price) || price <= 0) {
      showMsg('Please fill in name and a valid price.', 'error')
      return
    }

    setAdding(true)

    const sizesArray = form.sizes
      ? form.sizes.split(',').map((s) => s.trim()).filter(Boolean)
      : null

    const payload: Database['public']['Tables']['products']['Insert'] = {
      name: form.name,
      category: form.category,
      price,
      description: form.description,
      image_url: form.image_url || null,
      sizes: sizesArray,
      in_stock: form.in_stock,
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabaseAdmin as any).from('products').insert(payload)

    if (error) {
      showMsg('Failed to add product: ' + error.message, 'error')
    } else {
      showMsg('Product added!', 'success')
      setForm(EMPTY_FORM)
      setShowForm(false)
      fetchProducts()
    }
    setAdding(false)
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return

    if (!adminConfigured) {
      showMsg('Service key not configured.', 'error')
      return
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabaseAdmin as any).from('products').delete().eq('id', id)
    if (error) {
      showMsg('Failed to delete: ' + error.message, 'error')
    } else {
      showMsg('Product deleted.', 'success')
      fetchProducts()
    }
  }

  const handleToggleStock = async (product: Product) => {
    if (!adminConfigured) {
      showMsg('Service key not configured.', 'error')
      return
    }

    const updatePayload: Database['public']['Tables']['products']['Update'] = { in_stock: !product.in_stock }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabaseAdmin as any)
      .from('products')
      .update(updatePayload)
      .eq('id', product.id)

    if (error) {
      showMsg('Failed to update stock: ' + error.message, 'error')
    } else {
      showMsg(`Marked as ${!product.in_stock ? 'in stock' : 'sold out'}.`, 'success')
      fetchProducts()
    }
  }

  const previewUrl = form.image_url || null

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f0f12] transition-colors">
      <header className="bg-white dark:bg-gray-900 border-b border-brand-100 dark:border-gray-800 shadow-sm transition-colors">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-brand-500" />
            <h1 className="font-serif text-xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              View Store
            </a>
            <button
              onClick={onLogout}
              className="text-sm text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {message && (
          <div
            className={[
              'mb-6 px-4 py-3 rounded-xl text-sm font-medium text-center',
              message.type === 'success'
                ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800'
                : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800',
            ].join(' ')}
          >
            {message.text}
          </div>
        )}

        {(!supabaseConfigured || !adminConfigured) && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-sm border border-amber-200 dark:border-amber-800 text-center font-medium">
            {!supabaseConfigured && 'Supabase not configured. '}
            {!adminConfigured && 'Service key missing — cannot write to database. '}
            Add the required keys to your .env file.
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-gray-900 dark:text-white">Products</h2>
            <p className="text-gray-400 dark:text-gray-500 text-sm mt-0.5">{products.length} product{products.length !== 1 ? 's' : ''} in database</p>
          </div>
          <button
            onClick={() => { setShowForm(!showForm); if (showForm) setForm(EMPTY_FORM) }}
            className={[
              'px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm',
              showForm
                ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                : 'bg-brand-600 text-white hover:bg-brand-700 shadow-brand-200 dark:shadow-brand-900/50',
            ].join(' ')}
          >
            {showForm ? 'Cancel' : '+ Add Product'}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleAddProduct}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-brand-100 dark:border-gray-800 p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-brand-200 dark:border-gray-700 bg-brand-50/50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-800 focus:border-brand-500 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/30 outline-none transition-all text-gray-900 dark:text-white"
                placeholder="Product name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
                className="w-full px-4 py-2.5 rounded-xl border border-brand-200 dark:border-gray-700 bg-brand-50/50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-800 focus:border-brand-500 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/30 outline-none transition-all text-gray-900 dark:text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price (GHS) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-brand-200 dark:border-gray-700 bg-brand-50/50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-800 focus:border-brand-500 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/30 outline-none transition-all text-gray-900 dark:text-white"
                placeholder="0.00"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Image</label>
              <input
                type="file"
                ref={fileRef}
                accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                onChange={handleFileChange}
                disabled={uploading}
                className="w-full text-sm text-gray-500 dark:text-gray-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-50 dark:file:bg-gray-800 file:text-brand-600 dark:file:text-brand-400 hover:file:bg-brand-100 dark:hover:file:bg-gray-700 file:cursor-pointer file:transition-colors"
              />
              {uploading && (
                <p className="text-xs text-brand-500 dark:text-brand-400 mt-1 font-medium">{uploadProgress}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Image URL <span className="text-gray-400 dark:text-gray-500 font-normal">(or upload above)</span>
              </label>
              <input
                value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-brand-200 dark:border-gray-700 bg-brand-50/50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-800 focus:border-brand-500 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/30 outline-none transition-all text-gray-900 dark:text-white"
                placeholder="https://... or use upload above"
              />
              {previewUrl && (
                <div className="mt-2 w-24 h-24 rounded-lg overflow-hidden border border-brand-100 dark:border-gray-700">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
                  />
                </div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-brand-200 dark:border-gray-700 bg-brand-50/50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-800 focus:border-brand-500 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/30 outline-none transition-all text-gray-900 dark:text-white resize-none"
                rows={2}
                placeholder="Product description..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Sizes <span className="text-gray-400 dark:text-gray-500 font-normal">(comma-separated)</span>
              </label>
              <input
                value={form.sizes}
                onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-brand-200 dark:border-gray-700 bg-brand-50/50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-800 focus:border-brand-500 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/30 outline-none transition-all text-gray-900 dark:text-white"
                placeholder="S, M, L"
              />
            </div>

            <div className="flex items-end">
              <label className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-brand-200 dark:border-gray-700 bg-brand-50/50 dark:bg-gray-800 cursor-pointer hover:bg-brand-50 dark:hover:bg-gray-700 transition-colors">
                <input
                  type="checkbox"
                  checked={form.in_stock}
                  onChange={(e) => setForm({ ...form, in_stock: e.target.checked })}
                  className="w-4 h-4 rounded border-brand-300 dark:border-gray-600 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">In Stock</span>
              </label>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={adding || uploading}
                className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-300 dark:disabled:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-all shadow-md shadow-brand-200 dark:shadow-brand-900/50 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                {uploading ? 'Uploading image...' : adding ? 'Adding...' : 'Add Product'}
              </button>
            </div>
          </form>
        )}

        {loading && (
          <div className="text-center py-16">
            <p className="text-gray-400 dark:text-gray-500">Loading products...</p>
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 dark:text-gray-500 text-lg">No products in the database yet.</p>
            {!showForm && supabaseConfigured && (
              <button
                onClick={() => setShowForm(true)}
                className="mt-3 text-brand-600 dark:text-brand-400 font-semibold hover:text-brand-700 dark:hover:text-brand-300 underline underline-offset-2 text-sm"
              >
                Add your first product
              </button>
            )}
          </div>
        )}

        {!loading && products.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-brand-100 dark:border-gray-800 overflow-hidden transition-colors">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-50/50 dark:bg-gray-800/50 text-left">
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">Product</th>
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 hidden sm:table-cell">Category</th>
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">Price</th>
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-50 dark:divide-gray-800">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-brand-50/30 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-brand-50 dark:bg-gray-800 overflow-hidden flex-shrink-0">
                          {product.image_url ? (
                            <img
                              src={product.image_url}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
                            />
                          ) : (
                            <div className="w-full h-full bg-brand-100 dark:bg-gray-700" />
                          )}
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white truncate max-w-[200px]">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400 hidden sm:table-cell capitalize">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                      GHS {product.price.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleToggleStock(product)}
                        className={[
                          'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all',
                          product.in_stock
                            ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/50'
                            : 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/50',
                        ].join(' ')}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${product.in_stock ? 'bg-green-500' : 'bg-red-400'}`} />
                        {product.in_stock ? 'In Stock' : 'Sold Out'}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 border border-red-200 dark:border-red-800 transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clipRule="evenodd" />
                        </svg>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
