import test from 'node:test'
import assert from 'node:assert/strict'
import { parseEiaWeekly, SERIES } from '../src/services/diesel/eia.js'
import { getLatestDiesel, getDieselHistory, prepareRows, syncDiesel } from '../src/services/dieselService.js'

const US = SERIES[0]

// Build an EIA-style history page: one row per month label, up to 5 weekly (date, price) cells per row.
function page({ title = 'Weekly U.S. No 2 Diesel Retail Prices  (Dollars per Gallon)', weeks = 130, end = '2026-12-07', price = (i) => 5 + (i % 7) / 100, cell } = {}) {
  const dates = []
  for (let i = weeks - 1; i >= 0; i--) dates.push(new Date(new Date(end).getTime() - i * 7 * 864e5))
  const rows = new Map()
  dates.forEach((d, i) => {
    const label = `${d.getUTCFullYear()}-${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()]}`
    if (!rows.has(label)) rows.set(label, [])
    rows.get(label).push([String(d.getUTCMonth() + 1).padStart(2, '0') + '/' + String(d.getUTCDate()).padStart(2, '0'), price(i).toFixed(3)])
  })
  const body = [...rows].map(([label, w]) => `<tr> <td class='B6'>&nbsp;&nbsp;${label}</td> ${w.map(([d, p]) => `<td class='B5'>${d}&nbsp;</td> <td class='B3'>${cell ?? p}&nbsp;&nbsp;&nbsp;</td>`).join(' ')} </tr>`).join('\n')
  return `<html><head><title>${title}</title></head><body><table>${body}</table></body></html>`
}

test('parseEiaWeekly: parses weekly observations oldest->newest with real dates and prices', () => {
  const obs = parseEiaWeekly(page(), US)
  assert.equal(obs.length, 130)
  assert.equal(obs.at(-1).observation_date, '2026-12-07')
  assert.ok(obs.every((o, i) => i === 0 || o.observation_date > obs[i - 1].observation_date))
  assert.equal(typeof obs[0].price, 'number')
})

test('parseEiaWeekly: a late-December week listed under January keeps the right year', () => {
  const html = page({ weeks: 120, end: '2026-01-05' }) // weeks around the year boundary
  const obs = parseEiaWeekly(html.replace("2025-Dec</td> <td class='B5'>12/29", "2026-Jan</td> <td class='B5'>12/29"), US)
  assert.ok(obs.some((o) => o.observation_date === '2025-12-29'))
})

test('parseEiaWeekly: refuses the wrong series, unreadable cells, absurd prices, too little data', () => {
  assert.throws(() => parseEiaWeekly(page({ title: 'Weekly U.S. Regular Gasoline Retail Prices  (Dollars per Gallon)' }), US), /not the expected series/)
  assert.throws(() => parseEiaWeekly(page({ title: 'Weekly U.S. No 2 Diesel Retail Prices  (Dollars per Barrel)' }), US), /not the expected series/)
  assert.throws(() => parseEiaWeekly(page({ cell: 'NA' }), US), /unreadable cell/)
  assert.throws(() => parseEiaWeekly(page({ price: () => 95.5 }), US), /plausible range/)
  assert.throws(() => parseEiaWeekly(page({ weeks: 20 }), US), /only 20 observations/)
  assert.throws(() => parseEiaWeekly('<html>Access denied</html>', US), /not the expected series/)
})

test('prepareRows: rejects an implausible jump and future dates; builds immutable history rows', () => {
  const obs = [{ observation_date: '2026-11-30', price: 5.474 }, { observation_date: '2026-12-07', price: 5.286 }]
  const today = new Date('2026-12-09')
  const rows = prepareRows(US, obs, null, '2026-12-09T00:00:00Z', today)
  assert.deepEqual(rows[1], { source: 'EIA', series_id: US.id, geography: 'U.S.', price: 5.286, currency: 'USD', unit: 'gallon', observation_date: '2026-12-07', retrieved_at: '2026-12-09T00:00:00Z' })
  assert.throws(() => prepareRows(US, [{ observation_date: '2026-12-08', price: 9.9 }], { observation_date: '2026-12-07', price: 5.286 }, 'x', today), /implausibly/)
  assert.throws(() => prepareRows(US, [{ observation_date: '2027-03-01', price: 5.3 }], null, 'x', today), /in the future/)
})

// What EIA would serve for each series URL (each page carries its own series title).
const pageFor = (opts) => async (url) => {
  const s = SERIES.find((x) => url.endsWith(x.id))
  return page({ ...opts, title: `Weekly ${s.title}  (Dollars per Gallon)` })
}

function fakeRepo(seed = {}) {
  const store = new Map(Object.entries(seed)) // series_id -> rows sorted newest first
  const calls = []
  return {
    calls, store,
    latestDiesel: async (id, n) => (store.get(id) ?? []).slice(0, n),
    insertDiesel: async (rows) => {
      calls.push(['insert', rows.length]); let n = 0
      for (const r of rows) { const l = store.get(r.series_id) ?? []; if (!l.some((x) => x.observation_date === r.observation_date)) { l.push(r); l.sort((a, b) => b.observation_date.localeCompare(a.observation_date)); store.set(r.series_id, l); n++ } }
      return n
    },
    lastSuccess: async () => '2026-12-08T17:05:00Z',
    dieselHistory: async (id, n) => (store.get(id) ?? []).slice(0, n).reverse(),
  }
}
const row = (id, geo, date, price) => ({ series_id: id, geography: geo, price, currency: 'USD', unit: 'gallon', observation_date: date, retrieved_at: '2026-12-08T17:05:00Z' })

test('getLatestDiesel: previous week, change and percent are calculated correctly', async () => {
  const repo = fakeRepo({ [US.id]: [row(US.id, 'U.S.', '2026-12-07', '5.286'), row(US.id, 'U.S.', '2026-11-30', '5.474')] })
  const out = await getLatestDiesel({ repo, now: new Date('2026-12-09T15:00:00Z') })
  assert.equal(out.price, 5.286)
  assert.equal(out.observationDate, '2026-12-07')
  assert.deepEqual(out.previous, { price: 5.474, observationDate: '2026-11-30' })
  assert.deepEqual(out.change, { amount: -0.188, percent: -3.43 })
  assert.equal(out.isStale, false)
  assert.equal(out.unit, 'USD per gallon')
  assert.match(out.source.name, /Energy Information Administration/)
  assert.equal(out.lastSuccessfulSyncAt, '2026-12-08T17:05:00Z')
})

test('getLatestDiesel: an old price is flagged stale (shown with its real date, never as live); none -> null', async () => {
  const repo = fakeRepo({ [US.id]: [row(US.id, 'U.S.', '2026-11-30', '5.474')] })
  const out = await getLatestDiesel({ repo, now: new Date('2026-12-14T00:00:00Z') }) // 14 days later, no new release
  assert.equal(out.isStale, true)
  assert.equal(out.observationDate, '2026-11-30')
  assert.equal(out.change, null) // only one observation: no invented previous week
  assert.equal(await getLatestDiesel({ repo: fakeRepo(), now: new Date() }), null)
})

test('getDieselHistory returns ordered points for the chart', async () => {
  const repo = fakeRepo({ [US.id]: [row(US.id, 'U.S.', '2026-12-07', '5.286'), row(US.id, 'U.S.', '2026-11-30', '5.474')] })
  const h = await getDieselHistory('US', 26, repo)
  assert.deepEqual(h.points, [{ date: '2026-11-30', price: 5.474 }, { date: '2026-12-07', price: 5.286 }])
})

test('syncDiesel: new week is added, history is preserved, re-running adds nothing', async () => {
  const repo = fakeRepo()
  const fetchOld = pageFor({ end: '2026-11-30' })
  const r1 = await syncDiesel({ repo, fetchPage: fetchOld, now: new Date('2026-12-01') })
  assert.equal(r1.status, 'success')
  const stored = repo.store.get(US.id).length
  assert.ok(stored >= 100)
  const r2 = await syncDiesel({ repo, fetchPage: fetchOld, now: new Date('2026-12-01') })
  assert.equal(r2.added, 0)
  const r3 = await syncDiesel({ repo, fetchPage: pageFor({ end: '2026-12-07' }), now: new Date('2026-12-09') })
  assert.equal(r3.added, SERIES.length) // exactly one new week per series
  assert.equal(repo.store.get(US.id).length, stored + 1)
  assert.ok(repo.store.get(US.id).some((r) => r.observation_date === '2026-11-30'), 'the previous week is still there')
})

test('syncDiesel: if the national series fails nothing is written or erased; region failures are partial', async () => {
  const repo = fakeRepo({ [US.id]: [row(US.id, 'U.S.', '2026-12-07', '5.286')] })
  await assert.rejects(syncDiesel({ repo, fetchPage: async () => { throw new Error('HTTP 500 from www.eia.gov') }, now: new Date('2026-12-09') }), /National series failed/)
  assert.equal(repo.calls.length, 0)
  assert.equal(repo.store.get(US.id).length, 1)

  const partial = await syncDiesel({
    repo: fakeRepo(),
    fetchPage: async (url) => { if (url.endsWith(SERIES[3].id)) throw new Error('HTTP 500'); return pageFor()(url) },
    now: new Date('2026-12-09'),
  })
  assert.equal(partial.status, 'partial')
  assert.match(partial.regionsFailed[0], /Gulf Coast/)
})
