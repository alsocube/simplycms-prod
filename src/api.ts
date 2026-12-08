export function getPostsUrl() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? '/api/posts/' : 'https://simplycms-golang-api-7dc47.containers.snapdeploy.app/posts/')
  return apiBase
}

export function getR2MetricsUrl() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? '/api/r2/metrics' : 'https://simplycms-golang-api-7dc47.containers.snapdeploy.app/r2/metrics')
  return apiBase
}

export function getR2PublicBaseUrl() {
  return import.meta.env.VITE_R2_PUBLIC_BASE_URL ?? 'https://cdn.simplycms.my.id'
}

export function getLoginUrl() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? '/api/login' : 'https://simplycms-golang-api-7dc47.containers.snapdeploy.app/login')
  return apiBase
}

export function getRegisterUrl() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
    ?? (import.meta.env.DEV ? '/api/user' : 'https://simplycms-golang-api-7dc47.containers.snapdeploy.app/user')
  return apiBase
}
