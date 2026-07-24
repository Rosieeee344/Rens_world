import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string) || 'https://placeholder.supabase.co'
const serviceKey = (import.meta.env.VITE_SUPABASE_SERVICE_KEY as string) || ''

export const adminConfigured = Boolean(
  serviceKey && serviceKey !== 'PLACEHOLDER_SERVICE_KEY'
)

export const supabaseAdmin = createClient<Database>(
  supabaseUrl,
  adminConfigured ? serviceKey : 'placeholder-key'
)
