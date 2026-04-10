export const JSON_HEADERS = { 'Content-Type': 'application/json' } as const

export function toPlainHeaders(headers: Headers) {
  const out: Record<string, string> = {}
  headers.forEach((value, key) => {
    out[key] = value
  })
  return out
}

export async function readResponseBody(res: Response) {
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

export async function fetchJsonWithLogs(input: {
  label: string
  url: string
  method: 'POST' | 'GET' | 'PATCH'
  headers: Record<string, string>
  body?: unknown
}) {
  console.groupCollapsed(`HTTP ${input.label}`)
  console.log('REQUEST', { method: input.method, url: input.url, headers: input.headers, body: input.body ?? null })

  let res: Response
  try {
    res = await fetch(input.url, {
      method: input.method,
      headers: input.headers,
      ...(typeof input.body === 'undefined' ? {} : { body: JSON.stringify(input.body) }),
    })
  } catch (e) {
    console.log('RESPONSE', { status: null, headers: null, body: null, error: e instanceof Error ? e.message : String(e) })
    console.groupEnd()
    throw e
  }

  const responseHeaders = toPlainHeaders(res.headers)
  const responseBody = await readResponseBody(res)
  console.log('RESPONSE', { status: res.status, statusText: res.statusText, headers: responseHeaders, body: responseBody })
  console.groupEnd()

  if (!res.ok) {
    const detail = typeof responseBody === 'string' ? responseBody : JSON.stringify(responseBody)
    throw new Error(`${input.label} failed (${res.status}). ${detail}`)
  }

  return responseBody
}
