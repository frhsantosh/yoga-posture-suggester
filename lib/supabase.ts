import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Only create client if both environment variables are set and valid
export const supabase: SupabaseClient | null = 
  supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http')
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

if (!supabase) {
  console.warn('Supabase environment variables are not set. The app will use hardcoded data.')
}

export interface Database {
  public: {
    Tables: {
      yoga_poses: {
        Row: {
          id: string
          name: string
          sanskrit_name: string
          difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
          benefits: string[]
          instructions: string[]
          duration: string
          image_query: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          sanskrit_name: string
          difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
          benefits: string[]
          instructions: string[]
          duration: string
          image_query: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          sanskrit_name?: string
          difficulty?: 'Beginner' | 'Intermediate' | 'Advanced'
          benefits?: string[]
          instructions?: string[]
          duration?: string
          image_query?: string
          created_at?: string
        }
      }
    }
  }
}

