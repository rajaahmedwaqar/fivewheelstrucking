import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'
import { runMarketSync } from '../src/services/syncService.js'

const SECRET = 'a'.repeat(40)

async function withServer(services, fn) {
  const server = createApp(services).listen(0)
  const base = `http://localhost:${server.address().port}`
  try { await fn(base) } finally { server.close() }
}
const post = (base, headers = {}, body) => fetch(`${base}/api/internal/sync-market-data`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: body && JSON.stringify(body) })
const okSync = { runMarketSync: async () => ({ busy: false, ok: true, results: { news: { ok: true }, diesel: { ok: true } } }) }

test('sync endpoint: rejects missing / wrong secret; never runs the sync', async () => {
  process.env.SYNC_SECRET = SECRET
  let ran = 0
  await withServer({ syncService: { runMarketSync: async () => { ran++; return okSync.runMarketSync() } } }, async (base) => {
    assert.equal((await post(base)).status, 401)
    assert.equal((await post(base, { Authorization: 'Bearer wrong' })).status, 401)
    assert.equal((await post(base, { Authorization: `Bearer ${SECRET}x` })).status, 401)
    assert.equal((await post(base, { Authorization: SECRET })).status, 401) // not a Bearer header
    assert.equal((await post(base, { 'x-sync-secret': SECRET })).status, 401)
    assert.equal((await fetch(`${base}/api/internal/sync-market-data`)).status, 404) // GET does not exist
  })
  assert.equal(ran, 0)
})

test('sync endpoint: fails closed when no (or a weak) secret is configured', async () => {
  await withServer({ syncService: okSync }, async (base) => {
    delete process.env.SYNC_SECRET
    assert.equal((await post(base, { Authorization: 'Bearer ' })).status, 503)
    process.env.SYNC_SECRET = 'short'
    assert.equal((await post(base, { Authorization: 'Bearer short' })).status, 503)
  })
})

test('sync endpoint: valid secret runs it; validates "only"; 409 when busy; 502 when a source failed', async () => {
  process.env.SYNC_SECRET = SECRET
  const auth = { Authorization: `Bearer ${SECRET}` }
  const calls = []
  const syncService = { runMarketSync: async (o) => { calls.push(o.only); return { busy: false, ok: true, results: { news: { ok: true, added: 2 } } } } }
  await withServer({ syncService }, async (base) => {
    const res = await post(base, auth)
    assert.equal(res.status, 200)
    assert.deepEqual((await res.json()).results.news, { ok: true, added: 2 })
    assert.equal((await post(base, auth, { only: 'diesel' })).status, 200)
    assert.equal((await post(base, auth, { only: 'everything' })).status, 400)
    assert.deepEqual(calls, [undefined, 'diesel'])
  })
  await withServer({ syncService: { runMarketSync: async () => ({ busy: true }) } }, async (base) => assert.equal((await post(base, auth)).status, 409))
  await withServer({ syncService: { runMarketSync: async () => ({ busy: false, ok: false, results: { news: { ok: false, error: 'HTTP 503' }, diesel: { ok: true } } }) } }, async (base) => {
    const res = await post(base, auth)
    assert.equal(res.status, 502)
    assert.equal((await res.json()).results.news.error, 'HTTP 503')
  })
})

test('runMarketSync: one failing source does not block or erase the other; runs are logged', async () => {
  const logs = []
  const repo = { logRun: async (r) => { logs.push(r) } }
  const out = await runMarketSync({ repo, jobs: { news: async () => { throw new Error('feed down') }, diesel: async () => ({ added: 6, status: 'success' }) } })
  assert.equal(out.ok, false)
  assert.equal(out.results.news.ok, false)
  assert.equal(out.results.diesel.added, 6)
  assert.deepEqual(logs.map((l) => [l.source, l.status]).sort(), [['diesel', 'success'], ['news', 'error']])
})

test('runMarketSync: a logging failure does not turn a successful sync into a failure; concurrent calls are refused', async () => {
  const repo = { logRun: async () => { throw new Error('db down') } }
  let release
  const slow = new Promise((r) => { release = r })
  const first = runMarketSync({ repo, jobs: { news: async () => { await slow; return { added: 1 } }, diesel: async () => ({ added: 0 }) } })
  const second = await runMarketSync({ repo, jobs: {} })
  assert.equal(second.busy, true)
  release()
  const out = await first
  assert.equal(out.ok, true)
})

test('public endpoints: read-only data from the services, validated parameters, no write methods', async () => {
  const newsService = { getNews: async (limit) => [{ id: '1', title: `limit ${limit}` }] }
  const dieselService = { getLatestDiesel: async () => ({ price: 5.286 }), getDieselHistory: async (k, w) => ({ geography: k, points: [], weeks: w }) }
  await withServer({ newsService, dieselService }, async (base) => {
    assert.deepEqual(await (await fetch(`${base}/api/news?limit=3`)).json(), { articles: [{ id: '1', title: 'limit 3' }] })
    assert.equal((await (await fetch(`${base}/api/news?limit=9999`)).json()).articles[0].title, 'limit 20') // clamped
    assert.deepEqual(await (await fetch(`${base}/api/diesel-prices/latest`)).json(), { price: 5.286 })
    assert.equal((await (await fetch(`${base}/api/diesel-prices/history?geography=midwest&weeks=2`)).json()).weeks, 4) // clamped to min 4
    assert.equal((await fetch(`${base}/api/diesel-prices/history?geography=MARS`)).status, 400)
    assert.equal((await fetch(`${base}/api/news`, { method: 'POST' })).status, 404)
    assert.match((await fetch(`${base}/api/news`)).headers.get('cache-control'), /max-age=300/)
  })
  await withServer({ dieselService: { getLatestDiesel: async () => null } }, async (base) => assert.equal((await fetch(`${base}/api/diesel-prices/latest`)).status, 404))
})
