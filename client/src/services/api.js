import axios from 'axios'

export function normalizeApiBaseUrl(url) {
  const baseUrl = url.replace(/\/+$/, '')
  return `${baseUrl.replace(/\/api$/i, '')}/api`
}

const api = axios.create({
  baseURL: normalizeApiBaseUrl(import.meta.env.VITE_API_URL || 'http://localhost:5000/api'),
  withCredentials: true
})

let sessionCsrfToken = ''
function cookieCsrfToken() {
  return document.cookie.split('; ').find((row) => row.startsWith('jobtrack_csrf='))?.split('=')[1]
}
export const setCsrfToken = (token) => { sessionCsrfToken = token || '' }

api.interceptors.request.use((config) => {
  const token = sessionCsrfToken || cookieCsrfToken()
  if (['post', 'put', 'patch', 'delete'].includes(config.method) && token) config.headers['X-CSRF-Token'] = token
  return config
})

export function apiMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.message || fallback
}

export default api
