import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

const configured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'PLACEHOLDER_SUPABASE_URL' &&
  supabaseAnonKey !== 'PLACEHOLDER_SUPABASE_ANON_KEY'
)

if (!configured) {
  console.warn(
    "[Ren's World] Supabase credentials not configured.\n" +
    'Copy .env.example to .env and fill in your credentials.\n' +
    'Products will not load until VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set.'
  )
}

// Use a valid-looking placeholder URL so createClient doesn't throw on construction.
// Queries will simply fail (and be caught) until real credentials are provided.
export const supabase = createClient<Database>(
  configured ? supabaseUrl! : 'https://placeholder.supabase.co',
  configured ? supabaseAnonKey! : 'placeholder-key'
)

export { configured as supabaseConfigured }
