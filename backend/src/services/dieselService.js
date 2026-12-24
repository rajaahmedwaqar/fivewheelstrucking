import { fetchText } from '../lib/http.js'
import { EIA_BASE, EIA_HOME, EIA_US_PAGE, SERIES, parseEiaWeekly, recent } from './diesel/eia.js'
import { marketRepo } from './marketRepo.js'

const BACKFILL_WEEKS = 104 // ~2 years of history per series on each sync (existing weeks are simply skipped)
const MAX_WEEKLY_MOVE = 0.4 // a >40% week-over-week jump is far outside reality: treat as a parse/data error, don't store
const STALE_AFTER_DAYS = 10 // EIA publishes weekly (Tue, for Monday); 10 days leaves room for a holiday delay
const SOURCE = { name: 'U.S. Energy Information Administration (EIA)', url: EIA_US_PAGE, home: EIA_HOME }

const round = (n, d) => Math.round(n * 10 ** d) / 10 ** d

// Pure: decide which parsed observations to insert, rejecting implausible new ones.
export function prepareRows(series, observations, previousStored, retrievedAt, today = new Date()) {
  const rows = []
  let prev = previousStored // newest already-stored price for this series (if any)
  for (const o of recent(observations, BACKFILL_WEEKS)) {
    if (new Date(o.observation_date).getTime() > today.getTime() + 864e5) throw new Error(`${series.geography}: observation date ${o.observation_date} is in the future`)
    if (prev && o.observation_date > prev.observation_date && Math.abs(o.price - prev.price) / prev.price > MAX_WEEKLY_MOVE) {
      throw new Error(`${series.geography}: ${o.observation_date} price ${o.price} moved implausibly from ${prev.price}`)
    }
    rows.push({ source: 'EIA', series_id: series.id, geography: series.geography, price: o.price, currency: 'USD', unit: 'gallon', observation_date: o.observation_date, retrieved_at: retrievedAt })
    if (!prev || o.observation_date > prev.observation_date) prev = o
  }
  return rows
}

export async function syncDiesel({ repo = marketRepo, fetchPage = (url) => fetchText(url, { accept: 'text/html' }), now = new Date() } = {}) {
  const retrievedAt = now.toISOString()
  let added = 0
  const failures = []
  let nationalOk = false
  for (const s of SERIES) {
    try {
      const obs = parseEiaWeekly(await fetchPage(EIA_BASE + s.id), s)
      const [prev] = await repo.latestDiesel(s.id, 1)
      const rows = prepareRows(s, obs, prev && { observation_date: prev.observation_date, price: Number(prev.price) }, retrievedAt, now)
      added += await repo.insertDiesel(rows)
      if (s.national) nationalOk = true
    } catch (err) {
      failures.push(`${s.geography}: ${err.message}`)
    }
  }
  // Failures never remove anything: whatever was stored before is still served.
  if (!nationalOk) throw new Error(`National series failed. ${failures.join(' | ')}`)
  return { added, regionsFailed: failures.length ? failures : undefined, status: failures.length ? 'partial' : 'success' }
}

function change(cur, prev) {
  if (!prev) return null
  const amount = round(Number(cur.price) - Number(prev.price), 3)
  return { amount, percent: round((amount / Number(prev.price)) * 100, 2) }
}

export async function getLatestDiesel({ repo = marketRepo, now = new Date() } = {}) {
  // All reads are independent: run them at once (one database round trip of waiting instead of seven in a row).
  const [series, lastSuccessfulSyncAt] = await Promise.all([
    Promise.all(SERIES.map((s) => repo.latestDiesel(s.id, 2))),
    repo.lastSuccess('diesel'),
  ])
  const [[cur, prev], ...regionRows] = series
  if (!cur) return null
  const ageDays = (now.getTime() - new Date(cur.observation_date).getTime()) / 864e5
  const regions = []
  SERIES.slice(1).forEach((s, i) => {
    const [r, rp] = regionRows[i]
    if (r) regions.push({ key: s.key, geography: s.geography, price: Number(r.price), observationDate: r.observation_date, change: change(r, rp)?.amount ?? null })
  })
  return {
    geography: cur.geography,
    price: Number(cur.price),
    currency: cur.currency,
    unit: 'USD per gallon',
    description: 'Weekly U.S. average retail on-highway diesel price (all types). Not a real-time truck-stop price.',
    observationDate: cur.observation_date,
    retrievedAt: cur.retrieved_at,
    previous: prev ? { price: Number(prev.price), observationDate: prev.observation_date } : null,
    change: change(cur, prev),
    // Awaiting the next release: the price is shown with its real date and flagged, never passed off as current.
    isStale: ageDays > STALE_AFTER_DAYS,
    lastSuccessfulSyncAt,
    regions,
    source: SOURCE,
  }
}

export async function getDieselHistory(key, weeks, repo = marketRepo) {
  const s = SERIES.find((x) => x.key === key) ?? SERIES[0]
  const rows = await repo.dieselHistory(s.id, weeks)
  return { geography: s.geography, unit: 'USD per gallon', points: rows.map((r) => ({ date: r.observation_date, price: Number(r.price) })), source: SOURCE }
}
