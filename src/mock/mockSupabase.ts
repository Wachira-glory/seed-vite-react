import { User, Session, AuthError } from '@supabase/supabase-js'
import { CONFIG_RECORDS } from './mock-configs'
import { API_RECORDS } from './mock-apis'
import { APP_RECORDS } from './mock-apps'
import { API_KEY_RECORDS } from './mock-api-keys'

type MockTableRow = Record<string, any>

type PostgrestError = {
  message: string
  code?: string
}

const SHOULD_LOG_MOCK_HTTP = import.meta.env.VITE_USE_MOCK_API === 'true'

function normalizeTableName(input: string) {
  const parts = input.split('.')
  return parts[parts.length - 1]
}

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

const TABLE_NAME_TO_RECORDS: Record<string, MockTableRow[]> = {
  configs: deepClone(CONFIG_RECORDS as any[]),
  apis: deepClone(API_RECORDS as any[]),
  apps: deepClone(APP_RECORDS as any[]),
  api_keys: deepClone(API_KEY_RECORDS as any[]),
  profiles: [],
}

TABLE_NAME_TO_RECORDS.configs_public_v = TABLE_NAME_TO_RECORDS.configs
TABLE_NAME_TO_RECORDS.apis_public_v = TABLE_NAME_TO_RECORDS.apis
TABLE_NAME_TO_RECORDS.apis_v = TABLE_NAME_TO_RECORDS.apis
TABLE_NAME_TO_RECORDS.apps_v = TABLE_NAME_TO_RECORDS.apps
TABLE_NAME_TO_RECORDS.api_keys_v = TABLE_NAME_TO_RECORDS.api_keys
TABLE_NAME_TO_RECORDS.profiles_v = TABLE_NAME_TO_RECORDS.profiles

function getNextNumericId(rows: MockTableRow[]) {
  const maxId = rows.reduce((max, row) => (typeof row.id === 'number' && row.id > max ? row.id : max), 0)
  return maxId + 1
}

function logMockHttp(event: {
  client: 'app'
  method: 'GET' | 'POST'
  path: string
  requestBody?: unknown
  status: number
  response?: unknown
  error?: PostgrestError | null
}) {
  if (!SHOULD_LOG_MOCK_HTTP) return
  const title = `[Mock Supabase HTTP] ${event.method} ${event.path}`
  const body = event.status >= 400 ? (event.error ?? null) : (event.response ?? null)
  if (event.method === 'POST') {
    console.log(title, 'req', event.requestBody ?? null, 'res', event.status, body)
    return
  }
  console.log(title, event.status, body)
}

class MockPostgrestQueryBuilder {
  private tableName: string
  private table: MockTableRow[]
  private filters: Array<{ op: 'eq' | 'contains'; column: string; value: any }> = []
  private mutation:
    | { type: 'upsert' | 'insert'; rows: MockTableRow[]; onConflict?: string }
    | null = null

  constructor(tableName: string, table: MockTableRow[]) {
    this.tableName = tableName
    this.table = table
  }

  eq(column: string, value: any) {
    this.filters.push({ op: 'eq', column, value })
    return this
  }

  contains(column: string, value: any) {
    this.filters.push({ op: 'contains', column, value })
    return this
  }

  upsert(rowOrRows: MockTableRow | MockTableRow[], options?: { onConflict?: string }) {
    const rows = Array.isArray(rowOrRows) ? rowOrRows : [rowOrRows]
    this.mutation = { type: 'upsert', rows, onConflict: options?.onConflict }
    return this
  }

  insert(rowOrRows: MockTableRow | MockTableRow[]) {
    const rows = Array.isArray(rowOrRows) ? rowOrRows : [rowOrRows]
    this.mutation = { type: 'insert', rows }
    return this
  }

  select(_columns?: string) {
    return this
  }

  private matchesContains(container: unknown, query: unknown): boolean {
    if (!query || typeof query !== 'object') return true
    if (!container || typeof container !== 'object') return false
    const c = container as Record<string, unknown>
    const q = query as Record<string, unknown>
    for (const [k, v] of Object.entries(q)) {
      if (!(k in c)) return false
      if (v && typeof v === 'object') {
        if (!this.matchesContains(c[k], v)) return false
      } else if (c[k] !== v) {
        return false
      }
    }
    return true
  }

  private applyFilters(rows: MockTableRow[]) {
    return rows.filter((row) => {
      for (const f of this.filters) {
        if (f.op === 'eq') {
          if (row[f.column] !== f.value) return false
        }
        if (f.op === 'contains') {
          if (!this.matchesContains(row[f.column], f.value)) return false
        }
      }
      return true
    })
  }

  private execute(): { data: MockTableRow[] | null; error: PostgrestError | null } {
    if (this.mutation?.type === 'insert') {
      const inserted: MockTableRow[] = []
      for (const incoming of this.mutation.rows) {
        const next = { ...incoming }
        if (typeof next.id !== 'number') {
          next.id = getNextNumericId(this.table)
        }
        this.table.push(next)
        inserted.push(next)
      }

      const data = this.applyFilters(inserted)
      logMockHttp({
        client: 'app',
        method: 'POST',
        path: `/rest/v1/${this.tableName}`,
        requestBody: this.mutation.rows,
        status: 200,
        response: data,
        error: null,
      })
      return { data, error: null }
    }

    if (this.mutation?.type === 'upsert') {
      const onConflict = this.mutation.onConflict
      const upserted: MockTableRow[] = []

      for (const incoming of this.mutation.rows) {
        let existingIndex = -1
        if (onConflict) {
          existingIndex = this.table.findIndex((r) => r?.[onConflict] === incoming?.[onConflict])
        }

        if (existingIndex >= 0) {
          const merged = { ...this.table[existingIndex], ...incoming }
          this.table[existingIndex] = merged
          upserted.push(merged)
        } else {
          const next = { ...incoming }
          if (typeof next.id !== 'number') {
            next.id = getNextNumericId(this.table)
          }
          this.table.push(next)
          upserted.push(next)
        }
      }

      const data = this.applyFilters(upserted)
      logMockHttp({
        client: 'app',
        method: 'POST',
        path: `/rest/v1/${this.tableName}`,
        requestBody: this.mutation.rows,
        status: 200,
        response: data,
        error: null,
      })
      return { data, error: null }
    }

    const rows = this.applyFilters(this.table)
    logMockHttp({
      client: 'app',
      method: 'GET',
      path: `/rest/v1/${this.tableName}`,
      status: 200,
      response: rows,
      error: null,
    })
    return { data: rows, error: null }
  }

  async single(): Promise<{ data: MockTableRow | null; error: PostgrestError | null }> {
    const { data, error } = this.execute()
    if (error) return { data: null, error }
    const rows = data ?? []
    if (rows.length === 0) {
      logMockHttp({
        client: 'app',
        method: this.mutation?.type === 'upsert' ? 'POST' : 'GET',
        path: `/rest/v1/${this.tableName}`,
        status: 404,
        error: { message: 'No rows returned', code: 'PGRST116' },
      })
      return { data: null, error: { message: 'No rows returned', code: 'PGRST116' } }
    }
    if (rows.length > 1) {
      logMockHttp({
        client: 'app',
        method: this.mutation?.type === 'upsert' ? 'POST' : 'GET',
        path: `/rest/v1/${this.tableName}`,
        status: 400,
        error: { message: `Multiple rows returned for single() on ${this.tableName}` },
      })
      return { data: null, error: { message: `Multiple rows returned for single() on ${this.tableName}` } }
    }
    logMockHttp({
      client: 'app',
      method: this.mutation?.type === 'upsert' ? 'POST' : 'GET',
      path: `/rest/v1/${this.tableName}`,
      status: 200,
      response: rows[0],
      error: null,
    })
    return { data: rows[0], error: null }
  }

  then<TResult1 = any, TResult2 = never>(
    onfulfilled?: ((value: { data: MockTableRow[] | null; error: PostgrestError | null }) => TResult1 | PromiseLike<TResult1>) | undefined | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null,
  ) {
    try {
      const result = this.execute()
      return Promise.resolve(result).then(onfulfilled, onrejected)
    } catch (err) {
      return Promise.reject(err).then(onfulfilled, onrejected)
    }
  }
}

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

  public from(tableName: string) {
    const normalized = normalizeTableName(tableName)
    const records = TABLE_NAME_TO_RECORDS[normalized]
    if (!records) {
      TABLE_NAME_TO_RECORDS[normalized] = []
    }
    return new MockPostgrestQueryBuilder(normalized, TABLE_NAME_TO_RECORDS[normalized]!)
  }

  public rpc(name: string) {
    if (name === 'delete_user_self') {
      const userId = this.currentSession?.user?.id
      if (userId) {
        const profiles = TABLE_NAME_TO_RECORDS.profiles
        TABLE_NAME_TO_RECORDS.profiles = profiles.filter((p) => p.auth_id !== userId)
      }
      return Promise.resolve({ data: null, error: null })
    }
    return Promise.resolve({ data: null, error: null })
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
        console.log(`[Mock Supabase] channel.on: ${type}`, filter, callback)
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
