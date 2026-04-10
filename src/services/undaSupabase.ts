import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { supabase } from '@/services/supabase'
import { mockUnda } from '@/mock/mockUnda'
import { resolveNetworkUrl } from '@/utils/network'

const undaSupabaseUrl = import.meta.env.UNDA_SUPABASE_URL?.trim()
const undaSupabaseAnonKey = import.meta.env.UNDA_SUPABASE_ANON_KEY?.trim()
const useMock = import.meta.env.VITE_USE_MOCK_API === 'true'

let cachedClient: SupabaseClient | null = null
let cachedToken: string | null = null
let cachedTokenExpMs: number | null = null
let cachedTokenFetchedAtMs: number | null = null

/*
Unda token refresh strategy (readme)

- Unda access tokens (fetched via the app’s `unda-auth` function) can expire sooner than the app session.
- We cache the token, and proactively refresh it when it is close to expiry:
  - If the token is a JWT and contains `exp`, we refresh when `now >= exp - 60s`.
  - If `exp` cannot be read, we fall back to a conservative max-age (10 minutes).
- Realtime does not automatically inherit `global.headers.Authorization`, so when we build an Unda client we also set:
  - `client.realtime.setAuth(accessToken)`
- If a refreshed token differs from the cached token, we rebuild the Unda client so new Realtime subscriptions authenticate with the latest token.
*/

type UndaAuthPayload = {
  access_token?: string
  token?: string
  jwt?: string
}

function decodeBase64Url(input: string) {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(input.length / 4) * 4, '=')
  if (typeof atob === 'function') return atob(normalized)
  return ''
}

function readJwtExpMs(token: string): number | null {
  const parts = token.split('.')
  if (parts.length < 2) return null
  try {
    const payloadText = decodeBase64Url(parts[1] ?? '')
    if (!payloadText) return null
    const payload = JSON.parse(payloadText) as any
    const exp = payload?.exp
    if (typeof exp !== 'number' || !Number.isFinite(exp)) return null
    return exp * 1000
  } catch {
    return null
  }
}

function readInvokeStatus(error: unknown): number | null {
  const e = error as any
  const status = e?.context?.status ?? e?.status
  return typeof status === 'number' ? status : null
}

async function fetchUndaAccessToken() {
  const { data, error } = await supabase.functions.invoke('unda-auth', { method: 'GET' })
  if (error) {
    const status = readInvokeStatus(error)
    if (status === 405) {
      const { data: fallbackData, error: fallbackError } = await supabase.functions.invoke('unda-auth')
      if (fallbackError) throw fallbackError
      const payload = (fallbackData ?? {}) as UndaAuthPayload
      const token = payload.access_token ?? payload.jwt ?? payload.token
      if (!token) {
        throw new Error('Missing Unda access token from unda-auth')
      }
      return token
    }
    throw error
  }

  const payload = (data ?? {}) as UndaAuthPayload
  const token = payload.access_token ?? payload.jwt ?? payload.token
  if (!token) {
    throw new Error('Missing Unda access token from unda-auth')
  }
  return token
}

export function resetUndaSupabaseClient() {
  cachedClient = null
  cachedToken = null
  cachedTokenExpMs = null
  cachedTokenFetchedAtMs = null
}

export async function getUndaAccessToken() {
  if (useMock) return 'mock-unda-access-token'
  if (cachedToken) {
    if (cachedTokenExpMs === null) cachedTokenExpMs = readJwtExpMs(cachedToken)
    if (cachedTokenFetchedAtMs === null) cachedTokenFetchedAtMs = Date.now()
    const now = Date.now()
    const refreshSkewMs = 60_000
    if (cachedTokenExpMs !== null) {
      if (now < cachedTokenExpMs - refreshSkewMs) return cachedToken
    } else {
      const maxAgeMs = 10 * 60_000
      if (now - cachedTokenFetchedAtMs < maxAgeMs) return cachedToken
    }
  }
  const token = await fetchUndaAccessToken()
  cachedToken = token
  cachedTokenExpMs = readJwtExpMs(token)
  cachedTokenFetchedAtMs = Date.now()
  return token
}

export async function getUndaSupabaseClient() {
  if (useMock) return mockUnda as any

  if (!undaSupabaseUrl || !undaSupabaseAnonKey) {
    throw new Error('Missing UNDA_SUPABASE_URL or UNDA_SUPABASE_ANON_KEY')
  }

  let accessToken: string | null = null
  try {
    accessToken = await getUndaAccessToken()
  } catch {
    accessToken = null
  }

  if (cachedClient && cachedToken && accessToken && cachedToken === accessToken) {
    return cachedClient
  }

  if (cachedClient && cachedToken && !accessToken) {
    return cachedClient
  }

  const client = createClient(
    resolveNetworkUrl(undaSupabaseUrl) ?? undaSupabaseUrl,
    undaSupabaseAnonKey,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        headers: {
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      },
    },
  )

  if (accessToken) {
    client.realtime.setAuth(accessToken)
    cachedToken = accessToken
  }

  cachedClient = client
  return client
}
