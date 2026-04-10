import { PACKAGE_RECORDS } from './mock-packages'
import { PACKAGES_API_RECORDS } from './mock-packages-apis'
import { PAYMENT_RECORDS } from './mock-payments'
import { AuthError, Session, User } from '@supabase/supabase-js'

type MockTableRow = Record<string, any>

type PostgrestError = {
  message: string
  code?: string
}

const SHOULD_LOG_MOCK_HTTP = import.meta.env.VITE_USE_MOCK_API === 'true'

const MOCK_UNDA_USER: User = {
  id: 'mock-unda-user-123',
  aud: 'authenticated',
  role: 'authenticated',
  email: 'unda-test@example.com',
  confirmed_at: new Date().toISOString(),
  app_metadata: { provider: 'email' },
  user_metadata: {},
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  phone: '',
}

const MOCK_UNDA_SESSION: Session = {
  access_token: 'mock-unda-access-token',
  refresh_token: 'mock-unda-refresh-token',
  expires_in: 3600,
  token_type: 'bearer',
  user: MOCK_UNDA_USER,
}

function logMockHttp(event: {
  client: 'unda'
  method: 'GET' | 'POST'
  path: string
  requestBody?: unknown
  status: number
  response?: unknown
  error?: PostgrestError | null
}) {
  if (!SHOULD_LOG_MOCK_HTTP) return
  const title = `[Mock Unda HTTP] ${event.method} ${event.path}`
  const body = event.status >= 400 ? (event.error ?? null) : (event.response ?? null)
  if (event.method === 'POST') {
    console.log(title, 'req', event.requestBody ?? null, 'res', event.status, body)
    return
  }
  console.log(title, event.status, body)
}

function normalizeTableName(input: string) {
  const parts = input.split('.')
  return parts[parts.length - 1]
}

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export const UNDA_TABLE_NAME_TO_RECORDS: Record<string, MockTableRow[]> = {
  accounts_v: deepClone(PACKAGE_RECORDS as any[]),
  accounts_public_v: deepClone(PACKAGE_RECORDS as any[]),
  items_v: deepClone(PACKAGES_API_RECORDS as any[]),
  payments_v: deepClone(PAYMENT_RECORDS as any[]),
  payments: deepClone(PAYMENT_RECORDS as any[]), // for realtime
  channels_public_v: deepClone([
    {
      id: 1,
      p_id: 1,
      parent_uid: null,
      uid: 'ch_mpesa_1',
      name: 'MPESA Express',
      api_key: 'mpesa_public_key',
      mode: 'parent',
      category: 'mobile_money',
      provider: 'Mpesa',
      parent_channel_id: null,
      idata: {},
      data: {},
      status: 'active',
      p_fk: {},
    },
    {
      id: 2,
      p_id: 1,
      parent_uid: null,
      uid: 'ch_card_2',
      name: 'Visa/Mastercard',
      api_key: 'card_public_key',
      mode: 'parent',
      category: 'card',
      provider: 'Card',
      parent_channel_id: null,
      idata: {},
      data: {},
      status: 'active',
      p_fk: {},
    },
  ] as any[]),
  channels_v: deepClone([
    {
      id: 1,
      p_id: 1,
      parent_uid: null,
      uid: 'ch_mpesa_1',
      name: 'MPESA Express',
      api_key: 'mpesa_public_key',
      mode: 'parent',
      category: 'mobile_money',
      provider: 'Mpesa',
      parent_channel_id: null,
      idata: {},
      data: {},
      status: 'active',
      p_fk: {},
    },
    {
      id: 2,
      p_id: 1,
      parent_uid: null,
      uid: 'ch_card_2',
      name: 'Visa/Mastercard',
      api_key: 'card_public_key',
      mode: 'parent',
      category: 'card',
      provider: 'Card',
      parent_channel_id: null,
      idata: {},
      data: {},
      status: 'active',
      p_fk: {},
    },
  ] as any[]),
}

function getNextNumericId(rows: MockTableRow[]) {
  const maxId = rows.reduce((max, row) => (typeof row.id === 'number' && row.id > max ? row.id : max), 0)
  return maxId + 1
}

class MockUndaQueryBuilder {
  private tableName: string
  private table: MockTableRow[]
  private filters: Array<{ op: 'eq'; column: string; value: any }> = []
  private mutation:
    | { type: 'upsert'; rows: MockTableRow[]; onConflict?: string }
    | null = null

  constructor(tableName: string, table: MockTableRow[]) {
    this.tableName = tableName
    this.table = table
  }

  eq(column: string, value: any) {
    this.filters.push({ op: 'eq', column, value })
    return this
  }

  upsert(rowOrRows: MockTableRow | MockTableRow[], options?: { onConflict?: string }) {
    const rows = Array.isArray(rowOrRows) ? rowOrRows : [rowOrRows]
    this.mutation = { type: 'upsert', rows, onConflict: options?.onConflict }
    return this
  }

  select(_columns?: string) {
    return this
  }

  private applyFilters(rows: MockTableRow[]) {
    return rows.filter((row) => {
      for (const f of this.filters) {
        if (f.op === 'eq') {
          if (row[f.column] !== f.value) return false
        }
      }
      return true
    })
  }

  private execute(): { data: MockTableRow[] | null; error: PostgrestError | null } {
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
        client: 'unda',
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
      client: 'unda',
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
        client: 'unda',
        method: this.mutation?.type === 'upsert' ? 'POST' : 'GET',
        path: `/rest/v1/${this.tableName}`,
        status: 404,
        error: { message: 'No rows returned', code: 'PGRST116' },
      })
      return { data: null, error: { message: 'No rows returned', code: 'PGRST116' } }
    }
    if (rows.length > 1) {
      logMockHttp({
        client: 'unda',
        method: this.mutation?.type === 'upsert' ? 'POST' : 'GET',
        path: `/rest/v1/${this.tableName}`,
        status: 400,
        error: { message: `Multiple rows returned for single() on ${this.tableName}` },
      })
      return { data: null, error: { message: `Multiple rows returned for single() on ${this.tableName}` } }
    }
    logMockHttp({
      client: 'unda',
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

export class MockUndaClient {
  private currentSession: Session | null = null
  private authStateListeners: ((event: string, session: Session | null) => void)[] = []

  constructor() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem('mock-unda-session')
      if (stored) {
        try {
          this.currentSession = JSON.parse(stored)
        } catch {
          this.currentSession = null
        }
      }
    }
  }

  private notifyListeners(event: string, session: Session | null) {
    this.authStateListeners.forEach((callback) => callback(event, session))
  }

  public from(tableName: string) {
    const normalized = normalizeTableName(tableName)
    const records = UNDA_TABLE_NAME_TO_RECORDS[normalized]
    if (!records) {
      UNDA_TABLE_NAME_TO_RECORDS[normalized] = []
    }
    return new MockUndaQueryBuilder(normalized, UNDA_TABLE_NAME_TO_RECORDS[normalized]!)
  }

  public auth = {
    setPersistence: async (_persistence: any) => {
      return
    },

    signUp: async ({ email }: any) => {
      await new Promise((resolve) => setTimeout(resolve, 200))

      this.currentSession = { ...MOCK_UNDA_SESSION, user: { ...MOCK_UNDA_USER, email } }
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('mock-unda-session', JSON.stringify(this.currentSession))
      }
      this.notifyListeners('SIGNED_IN', this.currentSession)

      return { data: { user: this.currentSession.user, session: this.currentSession }, error: null }
    },

    signInWithPassword: async ({ email, password }: any) => {
      await new Promise((resolve) => setTimeout(resolve, 200))

      if (password === 'error') {
        return {
          data: { user: null, session: null },
          error: { message: 'Invalid login credentials' } as AuthError,
        }
      }

      this.currentSession = { ...MOCK_UNDA_SESSION, user: { ...MOCK_UNDA_USER, email } }
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('mock-unda-session', JSON.stringify(this.currentSession))
      }
      this.notifyListeners('SIGNED_IN', this.currentSession)

      return { data: { user: this.currentSession.user, session: this.currentSession }, error: null }
    },

    signOut: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100))

      this.currentSession = null
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.removeItem('mock-unda-session')
      }
      this.notifyListeners('SIGNED_OUT', null)

      return { error: null }
    },

    getSession: async () => {
      return { data: { session: this.currentSession }, error: null }
    },

    onAuthStateChange: (callback: (event: string, session: Session | null) => void) => {
      this.authStateListeners.push(callback)
      callback(this.currentSession ? 'SIGNED_IN' : 'SIGNED_OUT', this.currentSession)
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              this.authStateListeners = this.authStateListeners.filter((cb) => cb !== callback)
            },
          },
        },
      }
    },
  }
}

export const mockUnda = new MockUndaClient() as any
