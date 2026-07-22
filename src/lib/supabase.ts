import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[Ren\'s World] Missing Supabase environment variables.\n' +
    'Copy .env.example to .env and fill in your credentials.\n' +
    'Product loading will not work until this is configured.'
  )
}

// Use empty strings as fallback so the client can be constructed without
// throwing — the app will render but Supabase queries will fail gracefully.
export const supabase = createClient<Database>(
  supabaseUrl ?? '',
  supabaseAnonKey ?? ''
)
