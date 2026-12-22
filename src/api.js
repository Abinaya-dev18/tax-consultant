// Talks to the Node backend in /server. Set VITE_API_URL when the API is hosted elsewhere.
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function request(path, options) {
  let res
  try {
    res = await fetch(`${BASE}${path}`, options)
  } catch {
    throw new Error('Cannot reach the server. Please try again later.')
  }
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || 'Something went wrong. Please try again.')
  }
  return res
}

export async function post(path, body) {
  const res = await request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  return res.json()
}

// For forms that include a file (e.g. the course registration photo).
export async function postForm(path, formData) {
  const res = await request(path, { method: 'POST', body: formData })
  return res.json()
}

// POSTs JSON and saves the file the server sends back.
export async function downloadFile(path, body, fallbackName) {
  const res = await request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const disposition = res.headers.get('Content-Disposition') || ''
  const name = /filename="?([^";]+)"?/.exec(disposition)?.[1] || fallbackName
  const url = URL.createObjectURL(await res.blob())
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

// The login lasts 30 minutes (set by the server), so it is kept per tab in sessionStorage.
export function saveSession(token, user, expiresAt) {
  sessionStorage.setItem('token', token)
  sessionStorage.setItem('user', JSON.stringify(user))
  sessionStorage.setItem('expiresAt', expiresAt)
}

export function clearSession() {
  ;['token', 'user', 'expiresAt'].forEach((k) => sessionStorage.removeItem(k))
}

// Returns the token, or null (and clears the session) once the 30 minutes are up.
export function getToken() {
  const expiresAt = sessionStorage.getItem('expiresAt')
  if (!expiresAt || Date.now() >= new Date(expiresAt).getTime()) {
    clearSession()
    return null
  }
  return sessionStorage.getItem('token')
}

// For protected endpoints: sends the Bearer token and clears the session if the server says it expired.
export async function authGet(path) {
  const res = await fetch(`${BASE}${path}`, { headers: { Authorization: `Bearer ${getToken()}` } })
  if (res.status === 401) clearSession()
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Please log in again.')
  return res.json()
}

export async function logout() {
  const token = getToken()
  clearSession()
  if (token) await fetch(`${BASE}/auth/logout`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } }).catch(() => {})
}
