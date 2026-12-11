export function getPostsUrl() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? '/api/posts/' : 'https://api.simplycms.my.id/posts')
  return apiBase
}

export function getR2MetricsUrl() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? '/api/r2/metrics' : 'https://api.simplycms.my.id/r2/metrics')
  return apiBase
}

export function getR2PublicBaseUrl() {
  return import.meta.env.VITE_R2_PUBLIC_BASE_URL ?? 'https://cdn.simplycms.my.id'
}

export function getLoginUrl() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? '/api/login' : 'https://api.simplycms.my.id/login')
  return apiBase
}

export function getRegisterUrl() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? '/api/user' : 'https://api.simplycms.my.id/user')
  return apiBase
}
