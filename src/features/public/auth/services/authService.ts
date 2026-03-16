import { supabase } from '@/services/supabase'
import { useAuthStore } from '../stores/authStore'
import { Session, AuthChangeEvent } from '@supabase/supabase-js'

export const authService = {
  // Sign up with email and password
  async signUp(email: string, password: string) {
    useAuthStore.getState().setError(null)
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })
    
    if (!error && data.session) {
      useAuthStore.getState().setSession(data.session)
      useAuthStore.getState().setUser(data.user)
    } else if (error) {
      useAuthStore.getState().setError(error.message)
    }
    
    return { data, error }
  },

  // Sign in with email and password
  async signIn(email: string, password: string) {
    useAuthStore.getState().setError(null)
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    if (!error && data.session) {
      useAuthStore.getState().setSession(data.session)
      useAuthStore.getState().setUser(data.user)
    } else if (error) {
      useAuthStore.getState().setError(error.message)
    }
    
    return { data, error }
  },

  // Sign in with Google (OAuth)
  async signInWithGoogle(mode: 'login' | 'signup' = 'login') {
    useAuthStore.getState().setError(null)
    
    // Store intent in sessionStorage as a fallback since redirect URLs can be unreliable
    // or stripped by some OAuth providers/browsers
    sessionStorage.setItem('auth_intent', mode)

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // Redirect back to the page the user initiated the auth from
        // We append intent so we can check it on the client side after redirect
        redirectTo: `${window.location.origin}/auth/${mode}?intent=${mode}`,
        queryParams: {
          access_type: 'offline',
          prompt: mode === 'signup' ? 'consent' : 'select_account',
        },
        data: {
          intent: mode,
        },
      },
    })
    if (error) {
      useAuthStore.getState().setError(error.message)
    }
    return { data, error }
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut()
    if (!error) {
      useAuthStore.getState().setUser(null)
      useAuthStore.getState().setSession(null)
    }
    return { error }
  },

  // Delete self (used for post-login cleanup of unauthorized creations)
  async deleteSelf() {
    const { error } = await supabase.rpc('delete_user_self')
    if (!error) {
      await this.signOut()
    }
    return { error }
  },

  // Initialize auth listener
  initialize() {
    // Get initial session
    supabase.auth.getSession().then(({ data }: { data: { session: Session | null } }) => {
      const session = data.session
      useAuthStore.getState().setSession(session)
      useAuthStore.getState().setUser(session?.user ?? null)
      useAuthStore.getState().setLoading(false)
      // Note: We deliberately do NOT clear the error state here.
      // If there was an OAuth error, we want it to persist so the UI can display it.
    })

    // Listen for changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
      useAuthStore.getState().setSession(session)
      useAuthStore.getState().setUser(session?.user ?? null)
      useAuthStore.getState().setLoading(false)
    })

    return subscription
  },

  // Helper to ensure auth is ready (for guards)
  async ensureInitialized() {
    if (!useAuthStore.getState().isLoading) return

    // If still loading, force a check or wait
    const { data: { session } } = await supabase.auth.getSession()
    useAuthStore.getState().setSession(session)
    useAuthStore.getState().setUser(session?.user ?? null)
    useAuthStore.getState().setLoading(false)
  }
}
