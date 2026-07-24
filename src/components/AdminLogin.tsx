import { useState } from 'react'

interface AdminLoginProps {
  onLogin: () => void
}

const ADMIN_PASSWORD = (import.meta.env.VITE_ADMIN_PASSWORD as string)?.trim() || 'admin123'

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      onLogin()
    } else {
      setError('Incorrect password')
      setPassword('')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 dark:from-gray-900 dark:via-gray-900 dark:to-brand-950 transition-colors">
      <div className="w-full max-w-sm mx-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl shadow-brand-100/50 dark:shadow-brand-900/50 p-8 border border-brand-100 dark:border-gray-800">
          <div className="text-center mb-6">
            <span className="w-4 h-4 rounded-full bg-brand-500 inline-block mb-3" />
            <h1 className="font-serif text-2xl font-bold text-gray-900 dark:text-white">Admin Login</h1>
            <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Rens Luxe Dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                className="w-full px-4 py-3 rounded-xl border border-brand-200 dark:border-gray-700 bg-brand-50/50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-800 focus:border-brand-500 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/30 outline-none transition-all text-gray-900 dark:text-white"
                placeholder="Enter admin password"
                autoFocus
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm font-medium">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-brand-200 dark:shadow-brand-900/50 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-brand-50 dark:border-gray-800 text-center">
            <a href="/" className="text-sm text-gray-400 dark:text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Back to store
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
