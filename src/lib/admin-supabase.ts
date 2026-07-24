import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const serviceKey = import.meta.env.VITE_SUPABASE_SERVICE_KEY as string | undefined

export const adminConfigured = Boolean(serviceKey && serviceKey !== 'PLACEHOLDER_SERVICE_KEY')

export const supabaseAdmin = createClient<Database>(
  import.meta.env.VITE_SUPABASE_URL as string,
  adminConfigured ? serviceKey! : 'placeholder-key'
)
