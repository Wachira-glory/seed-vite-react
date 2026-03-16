import { User, Session, AuthError } from '@supabase/supabase-js'

// Simple mock user
const MOCK_USER: User = {
  id: 'mock-user-123',
  aud: 'authenticated',
  role: 'authenticated',
  email: 'test@example.com',
  confirmed_at: new Date().toISOString(),
  app_metadata: { provider: 'email' },
  user_metadata: {},
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  phone: '',
}

const MOCK_SESSION: Session = {
  access_token: 'mock-access-token',
  refresh_token: 'mock-refresh-token',
  expires_in: 3600,
  token_type: 'bearer',
  user: MOCK_USER,
}

// Mimic the Supabase client structure partially
export class MockSupabaseClient {
  private currentSession: Session | null = null
  private authStateListeners: ((event: string, session: Session | null) => void)[] = []

  constructor() {
    // Attempt to recover session from localStorage if it exists (simulating persistence)
    // Check if window/localStorage is available (it won't be in SSR/SSG build)
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem('mock-supabase-session')
      if (stored) {
        try {
          this.currentSession = JSON.parse(stored)
        } catch (e) {
          console.error('Failed to parse mock session')
        }
      }
    }
  }

  private notifyListeners(event: string, session: Session | null) {
    this.authStateListeners.forEach(callback => callback(event, session))
  }

  public auth = {
    signUp: async ({ email, password }: any) => {
      console.log('[Mock Supabase] SignUp:', email, password)
      await new Promise(resolve => setTimeout(resolve, 500)) // Fake delay

      this.currentSession = { ...MOCK_SESSION, user: { ...MOCK_USER, email } }
      
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('mock-supabase-session', JSON.stringify(this.currentSession))
      }
      this.notifyListeners('SIGNED_IN', this.currentSession)

      return { data: { user: this.currentSession.user, session: this.currentSession }, error: null }
    },

    signInWithPassword: async ({ email, password }: any) => {
      console.log('[Mock Supabase] SignIn:', email, password)
      await new Promise(resolve => setTimeout(resolve, 500))

      if (password === 'error') {
        return {
          data: { user: null, session: null },
          error: { message: 'Invalid login credentials' } as AuthError
        }
      }

      this.currentSession = { ...MOCK_SESSION, user: { ...MOCK_USER, email } }
      
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('mock-supabase-session', JSON.stringify(this.currentSession))
      }
      this.notifyListeners('SIGNED_IN', this.currentSession)

      return { data: { user: this.currentSession.user, session: this.currentSession }, error: null }
    },

    signInWithOAuth: async ({ provider }: { provider: 'google' | 'github' }) => {
      console.log('[Mock Supabase] SignInWithOAuth:', provider)
      // In a real OAuth flow, this would redirect the browser.
      // For mock, we'll simulate an immediate successful login by setting the session.
      // However, Supabase `signInWithOAuth` typically returns { data: { url } } and redirects.
      // Since we can't easily mock the redirect-loop in a single page without reloading,
      // we will simulate the effect of "coming back" logged in.

      await new Promise(resolve => setTimeout(resolve, 800))

      const mockEmail = `mock-${provider}-user@example.com`
      this.currentSession = {
        ...MOCK_SESSION,
        user: {
          ...MOCK_USER,
          email: mockEmail,
          app_metadata: { provider }
        }
      }

      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('mock-supabase-session', JSON.stringify(this.currentSession))
      }
      this.notifyListeners('SIGNED_IN', this.currentSession)

      return { data: { url: 'http://localhost:5173', provider }, error: null }
    },

    signOut: async () => {
      console.log('[Mock Supabase] SignOut')
      await new Promise(resolve => setTimeout(resolve, 200))

      this.currentSession = null
      
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.removeItem('mock-supabase-session')
      }
      this.notifyListeners('SIGNED_OUT', null)

      return { error: null }
    },

    getSession: async () => {
      console.log('[Mock Supabase] getSession')
      return { data: { session: this.currentSession }, error: null }
    },

    onAuthStateChange: (callback: (event: string, session: Session | null) => void) => {
      console.log('[Mock Supabase] onAuthStateChange registered')
      this.authStateListeners.push(callback)

      // Immediately fire with current state
      callback(this.currentSession ? 'SIGNED_IN' : 'SIGNED_OUT', this.currentSession)

      return {
        data: {
          subscription: {
            unsubscribe: () => {
              this.authStateListeners = this.authStateListeners.filter(cb => cb !== callback)
            }
          }
        }
      }
    }
  }

  public channel(name: string, opts?: any) {
    console.log(`[Mock Supabase] channel created: ${name}`, opts)
    return {
      on: (type: string, filter: any, callback: (payload: any) => void) => {
        console.log(`[Mock Supabase] channel.on: ${type}`, filter)
        return this.channel(name, opts)
      },
      subscribe: (callback?: (status: string) => void) => {
        console.log(`[Mock Supabase] channel.subscribe`)
        if (callback) {
          setTimeout(() => callback('SUBSCRIBED'), 100)
        }
        return this.channel(name, opts)
      },
      send: async (payload: any) => {
        console.log(`[Mock Supabase] channel.send`, payload)
        return 'ok'
      },
      unsubscribe: async () => {
        console.log(`[Mock Supabase] channel.unsubscribe`)
      }
    }
  }

  public removeChannel(channel: any) {
    console.log(`[Mock Supabase] removeChannel`)
    if (channel && channel.unsubscribe) {
      channel.unsubscribe()
    }
  }
}

export const mockSupabase = new MockSupabaseClient() as any
