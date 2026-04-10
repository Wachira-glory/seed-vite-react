import { supabase } from '@/services/supabase'
import { useAuthStore } from '../stores/authStore'
import { Session, AuthChangeEvent, User } from '@supabase/supabase-js'
import { table } from '@/services/tables'
import { resetUndaSupabaseClient } from '@/services/undaSupabase'

// Supabase internal persistence providers are not directly exported in all versions
// We will define minimal compatible objects or rely on the fact that setPersistence accepts localStorage/sessionStorage
const browserLocalPersistence = localStorage
const browserSessionPersistence = sessionStorage

export const authService = {
  // Sign up with email and password
  async signUp(email: string, password: string, fullName?: string) {
    useAuthStore.getState().setError(null)
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })
    
    if (!error && data.user) {
      // If we have a session (auto-login), sync the profile immediately
      if (data.session) {
        await this.syncProfile(data.user, fullName)
        useAuthStore.getState().setSession(data.session)
        useAuthStore.getState().setUser(data.user)
      }
    } else if (error) {
      useAuthStore.getState().setError(error.message)
    }
    
    return { data, error }
  },

  // Sync profile data to public.profiles table
  async syncProfile(user: User, fullName?: string) {
    const { error } = await supabase
      .from(table('profiles').write)
      .upsert({
        auth_id: user.id,
        full_name: fullName || user.user_metadata?.full_name,
        email: user.email,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'auth_id' })

    if (error) {
      return { data: null, error }
    }

    const { data: profile, error: fetchError } = await supabase
      .from(table('profiles').read)
      .select('*')
      .eq('auth_id', user.id)
      .single()

    if (!fetchError && profile) {
      useAuthStore.getState().setProfile(profile)
    }

    return { data: profile, error: fetchError }
  },

  // Fetch profile for the current user
  async fetchProfile(user: User) {
    const { data, error } = await supabase
      .from(table('profiles').read)
      .select('*')
      .eq('auth_id', user.id)
      .single()

    if (!error && data) {
      useAuthStore.getState().setProfile(data)
    } else if (error && error.code === 'PGRST116') { 
      // PGRST116 is "no rows returned" - create profile for SSO/new users
      console.info('No profile found, syncing from user data...')
      await this.syncProfile(user)
    } else if (error) {
      console.warn('Error fetching profile:', error.message)
    }
    return { data, error }
  },

  // Sign in with email and password
  async signIn(email: string, password: string, rememberMe: boolean = true) {
    useAuthStore.getState().setError(null)
    
    // Configure session persistence based on rememberMe preference
    // Note: setPersistence might not be available on all supabase client instances or versions
    // If it fails, we log it and proceed with default persistence
    try {
        const persistence = rememberMe ? browserLocalPersistence : browserSessionPersistence
        // @ts-ignore - setPersistence is not typed in all versions of supabase-js
        if (typeof supabase.auth.setPersistence === 'function') {
             // @ts-ignore
            await supabase.auth.setPersistence(persistence)
        }
    } catch (err) {
        console.warn('Failed to set auth persistence:', err)
    }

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

  // Logout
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
    let lastAccessToken: string | null = null

    // Get initial session
    supabase.auth.getSession().then(({ data }: { data: { session: Session | null } }) => {
      const session = data.session
      lastAccessToken = session?.access_token ?? null
      useAuthStore.getState().setSession(session)
      const user = session?.user ?? null
      useAuthStore.getState().setUser(user)
      
      if (user) {
        this.fetchProfile(user)
      }

      useAuthStore.getState().setLoading(false)
    })

    // Listen for changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
      // Keep unda session in sync with app session
      const nextAccessToken = session?.access_token ?? null
      if (nextAccessToken !== lastAccessToken) {
        resetUndaSupabaseClient()
        lastAccessToken = nextAccessToken
      }

      const user = session?.user ?? null
      useAuthStore.getState().setSession(session)
      useAuthStore.getState().setUser(user)
      
      if (user) {
        this.fetchProfile(user)
      } else {
        useAuthStore.getState().setProfile(null)
      }

      useAuthStore.getState().setLoading(false)
    })

    return subscription
  },

  // Helper to ensure auth is ready (for guards)
  async ensureInitialized() {
    if (!useAuthStore.getState().isLoading) return

    // If still loading, force a check or wait
    const { data: { session } } = await supabase.auth.getSession()
    const user = session?.user ?? null
    useAuthStore.getState().setSession(session)
    useAuthStore.getState().setUser(user)
    
    if (user) {
      await this.fetchProfile(user)
    }

    useAuthStore.getState().setLoading(false)
  }
}
