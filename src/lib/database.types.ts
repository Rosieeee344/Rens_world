// Auto-generated types for the Supabase database schema.
// Re-generate with: npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/lib/database.types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Category = 'bags' | 'dresses' | 'hygiene'

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string
          name: string
          category: Category
          price: number
          description: string
          image_url: string | null
          sizes: string[] | null
          in_stock: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          category: Category
          price: number
          description: string
          image_url?: string | null
          sizes?: string[] | null
          in_stock?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          category?: Category
          price?: number
          description?: string
          image_url?: string | null
          sizes?: string[] | null
          in_stock?: boolean
          created_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      category: Category
    }
  }
}

// Convenience type alias used throughout the app
export type Product = Database['public']['Tables']['products']['Row']
