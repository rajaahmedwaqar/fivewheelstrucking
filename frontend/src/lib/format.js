// Dates are shown exactly as the sources published them (never relabelled as "today").
export function shortDate(iso) {
  const d = new Date(iso)
  const sameYear = d.getFullYear() === new Date().getFullYear()
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) })
}

// EIA observation dates are plain calendar dates (YYYY-MM-DD): format without any timezone shifting.
export function calendarDate(ymd, withYear = true) {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}), timeZone: 'UTC' })
}

export const money = (n) => `$${n.toFixed(3)}`
