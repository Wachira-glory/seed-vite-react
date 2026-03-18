export function getPostAuthRedirect(defaultTo = '/stack-demo') {
  if (typeof window === 'undefined') return defaultTo

  const params = new URLSearchParams(window.location.search)
  const fromQuery = params.get('redirect')
  const fromSession = sessionStorage.getItem('post_auth_redirect')
  const raw = fromQuery || fromSession

  if (!raw) return defaultTo

  sessionStorage.removeItem('post_auth_redirect')

  const baseUrl = import.meta.env.BASE_URL || '/'
  const basepath = baseUrl === '/' ? '' : baseUrl.replace(/\/$/, '')

  try {
    const url = new URL(raw, window.location.origin)
    let path = `${url.pathname}${url.search}${url.hash}`

    if (basepath && path.startsWith(basepath)) {
      path = path.slice(basepath.length) || '/'
    }

    if (path.startsWith('/auth')) return defaultTo
    return path || defaultTo
  } catch {
    if (raw.startsWith('/auth')) return defaultTo
    if (raw.startsWith('/')) return raw
    return defaultTo
  }
}

export function setPostAuthRedirect(redirectTo: string) {
  if (typeof window === 'undefined') return
  sessionStorage.setItem('post_auth_redirect', redirectTo)
}
