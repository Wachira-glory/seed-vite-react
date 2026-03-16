import { createClient } from '@supabase/supabase-js'
import { mockSupabase } from '@/mock/mockSupabase'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const useMock = import.meta.env.VITE_USE_MOCK_API === 'true'

// Provide fallback values for development/testing if env vars are missing
// In a real app, you might want to throw an error if these are critical
const realSupabase = createClient(
  supabaseUrl || 'https://placeholder-project.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
)

if (useMock) {
  console.info('🔶 Using MOCK Supabase Client')
}

export const supabase = useMock ? mockSupabase : realSupabase
