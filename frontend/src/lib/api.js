// Thin client for the Express backend. In dev, Vite proxies /api to the backend (see vite.config.js).
const API_BASE = import.meta.env.VITE_API_URL || ''

export class ApiError extends Error {
  constructor(message, { status = 0, fields = null } = {}) {
    super(message)
    this.status = status
    this.fields = fields
  }
}

export async function submitLead(payload) {
  let res
  try {
    res = await fetch(`${API_BASE}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new ApiError('network')
  }
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(body.error || 'request failed', { status: res.status, fields: body.fields || null })
  return body
}

// ---- public read endpoints (news ticker + diesel box)
async function getJson(path, signal) {
  const res = await fetch(`${API_BASE}${path}`, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new ApiError('request failed', { status: res.status })
  return res.json()
}
export const getNews = (limit, signal) => getJson(`/api/news?limit=${limit}`, signal)
export const getDieselLatest = (signal) => getJson('/api/diesel-prices/latest', signal)
export const getDieselHistory = (weeks, signal) => getJson(`/api/diesel-prices/history?weeks=${weeks}`, signal)
