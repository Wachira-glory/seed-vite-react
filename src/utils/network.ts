export function resolveNetworkUrl(rawUrl: string | undefined): string | undefined {
  if (!rawUrl) return rawUrl
  if (typeof window === 'undefined') return rawUrl
  const host = window.location.hostname
  if (!host || host === 'localhost' || host === '127.0.0.1') return rawUrl
  try {
    const u = new URL(rawUrl)
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1' || u.hostname === '0.0.0.0') {
      u.hostname = host
      return u.toString()
    }
  } catch {
    return rawUrl
  }
  return rawUrl
}

export function stripTrailingSlash(url: string) {
  return url.replace(/\/$/, '')
}

