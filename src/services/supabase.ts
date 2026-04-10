import { createClient } from '@supabase/supabase-js'
import { mockSupabase } from '@/mock/mockSupabase'
import { resolveNetworkUrl } from '@/utils/network'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
const useMock = import.meta.env.VITE_USE_MOCK_API === 'true'

const realSupabase = createClient(
  resolveNetworkUrl(supabaseUrl) || 'https://placeholder-project.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
)

if (useMock) {
  console.info('🔶 Using MOCK Supabase Client')
}

export const supabase = useMock ? mockSupabase : realSupabase
