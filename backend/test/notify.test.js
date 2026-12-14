import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'
import { HttpError } from '../src/lib/HttpError.js'
import { notifyNewLead, buildEmail, _resetDuplicateWindow } from '../src/services/notifyService.js'

const env = { RESEND_API_KEY: 're_test_key', LEAD_NOTIFY_TO: 'owner@example.com, desk@example.com', LEAD_NOTIFY_FROM: 'FiveWheels Website <leads@example.com>' }
const lead = { source: 'contact', name: 'Test Driver', phone: '(555) 555-1234', mc_dot: 'MC 123456', equipment: 'Reefer', trucks: 3, lanes: 'TX to SE', message: null }
const form = { name: 'Test Driver', phone: '(555) 555-1234', mcdot: 'MC 123456', equipment: 'Reefer', trucks: '3', lanes: 'TX to SE', message: '', website: '', source: 'contact' }

// A fake Resend: records every request and answers with the given statuses in order (last one repeats).
function fakeResend(...statuses) {
  const calls = []
  const fetchImpl = async (url, init) => {
    calls.push({ url, headers: init.headers, body: JSON.parse(init.body) })
    const s = statuses[Math.min(calls.length - 1, statuses.length - 1)]
    if (s === 'network') throw new TypeError('fetch failed')
    return new Response(JSON.stringify(s < 300 ? { id: 'email_1' } : { message: 'boom' }), { status: s })
  }
  return { calls, fetchImpl }
}
const quiet = async (fn) => { const o = console.error; const logs = []; console.error = (...a) => logs.push(a.join(' ')); try { return [await fn(), logs] } finally { console.error = o } }

test('sends one email to the configured recipients with the lead details', async () => {
  _resetDuplicateWindow()
  const r = fakeResend(200)
  const out = await notifyNewLead(lead, { id: 'abc-123', createdAt: '2026-12-14T15:30:00Z' }, { env, fetchImpl: r.fetchImpl })
  assert.deepEqual(out, { sent: true })
  assert.equal(r.calls.length, 1)
  const { url, headers, body } = r.calls[0]
  assert.equal(url, 'https://api.resend.com/emails')
  assert.equal(headers.Authorization, 'Bearer re_test_key')
  assert.equal(headers['Idempotency-Key'], 'lead-abc-123')
  assert.deepEqual(body.to, ['owner@example.com', 'desk@example.com'])
  assert.equal(body.from, 'FiveWheels Website <leads@example.com>')
  assert.equal(body.subject, 'New lead: Test Driver, Reefer, 3 trucks')
  for (const part of ['Test Driver', '(555) 555-1234', 'MC 123456', 'Reefer', 'TX to SE', 'Contact page', 'abc-123', 'Dec 14, 2026']) assert.ok(body.text.includes(part), part)
  assert.ok(body.html.includes('href="tel:+15555551234"'))
})

test('not configured: nothing is sent', async () => {
  _resetDuplicateWindow()
  const r = fakeResend(200)
  const out = await notifyNewLead(lead, { id: 'x' }, { env: { RESEND_API_KEY: 'k' }, fetchImpl: r.fetchImpl })
  assert.deepEqual(out, { sent: false, reason: 'not-configured' })
  assert.equal(r.calls.length, 0)
})

test('the same details twice within the window: one email; different details: another email', async () => {
  _resetDuplicateWindow()
  const r = fakeResend(200)
  assert.equal((await notifyNewLead(lead, { id: '1' }, { env, fetchImpl: r.fetchImpl })).sent, true)
  assert.deepEqual(await notifyNewLead({ ...lead, phone: '555.555.1234', name: 'test driver' }, { id: '2' }, { env, fetchImpl: r.fetchImpl }), { sent: false, reason: 'duplicate' })
  assert.equal((await notifyNewLead({ ...lead, trucks: 4 }, { id: '3' }, { env, fetchImpl: r.fetchImpl })).sent, true)
  assert.equal(r.calls.length, 2)
})

test('server error: retried once with the same idempotency key, then logged; a later resubmission can notify', async () => {
  _resetDuplicateWindow()
  const r = fakeResend(500)
  const [out, logs] = await quiet(() => notifyNewLead(lead, { id: 'L1' }, { env, fetchImpl: r.fetchImpl, retryDelayMs: 1 }))
  assert.deepEqual(out, { sent: false, reason: 'failed' })
  assert.equal(r.calls.length, 2)
  assert.equal(r.calls[0].headers['Idempotency-Key'], r.calls[1].headers['Idempotency-Key'])
  assert.match(logs.join('\n'), /lead L1 failed: Resend responded 500/)
  assert.ok(!logs.join('\n').includes('555'), 'the log must not contain the lead\'s phone number')
  const ok = fakeResend(200)
  assert.equal((await notifyNewLead(lead, { id: 'L2' }, { env, fetchImpl: ok.fetchImpl })).sent, true)
})

test('network error then success: delivered on the retry', async () => {
  _resetDuplicateWindow()
  const r = fakeResend('network', 200)
  assert.deepEqual(await notifyNewLead(lead, { id: 'n' }, { env, fetchImpl: r.fetchImpl, retryDelayMs: 1 }), { sent: true })
  assert.equal(r.calls.length, 2)
})

test('client error (bad key, unverified sender): not retried', async () => {
  _resetDuplicateWindow()
  const r = fakeResend(403)
  const [out] = await quiet(() => notifyNewLead(lead, { id: 'k' }, { env, fetchImpl: r.fetchImpl, retryDelayMs: 1 }))
  assert.equal(out.reason, 'failed')
  assert.equal(r.calls.length, 1)
})

test('email content is HTML-escaped', () => {
  const { html, subject } = buildEmail({ ...lead, name: '<b>x</b>', message: 'a & "b"', trucks: 1 }, { id: 'i' })
  assert.ok(!html.includes('<b>x</b>'))
  assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;') && html.includes('a &amp; &quot;b&quot;'))
  assert.equal(subject, 'New lead: <b>x</b>, Reefer, 1 truck') // subject is plain text, not HTML
})

// ---- through the real HTTP endpoint, with the real notifier and a fake Resend ----
async function api(leadsService, fetchImpl, fn) {
  const pending = []
  const leadNotifier = { notifyNewLead: (l, meta) => { const p = notifyNewLead(l, meta, { env, fetchImpl, retryDelayMs: 1 }); pending.push(p); return p } }
  const server = createApp({ leadsService, leadNotifier }).listen(0)
  const base = `http://localhost:${server.address().port}`
  try {
    await fn((body) => fetch(base + '/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }))
    await Promise.all(pending)
  } finally { server.close() }
}

test('API: valid lead is saved, then exactly one email is sent', async () => {
  _resetDuplicateWindow()
  const saved = []; const r = fakeResend(200)
  await api({ saveLead: async (l) => { saved.push(l); return { id: 'db-1', created_at: '2026-12-14T15:30:00Z' } } }, r.fetchImpl, async (post) => {
    assert.equal((await post(form)).status, 201)
  })
  assert.equal(saved.length, 1)
  assert.equal(r.calls.length, 1)
  assert.equal(r.calls[0].headers['Idempotency-Key'], 'lead-db-1')
})

test('API: invalid and spam-trap submissions send no email', async () => {
  _resetDuplicateWindow()
  const r = fakeResend(200)
  await api({ saveLead: async () => ({ id: 'x' }) }, r.fetchImpl, async (post) => {
    assert.equal((await post({ ...form, phone: '12' })).status, 422)
    assert.equal((await post({ ...form, website: 'http://spam' })).status, 201)
  })
  assert.equal(r.calls.length, 0)
})

test('API: when saving fails, no email is sent and the error is reported', async () => {
  _resetDuplicateWindow()
  const r = fakeResend(200)
  await quiet(() => api({ saveLead: async () => { throw new HttpError(500, 'Could not save your details.', { log: 'db down' }) } }, r.fetchImpl, async (post) => {
    assert.equal((await post(form)).status, 500)
  }))
  assert.equal(r.calls.length, 0)
})

test('API: email failure still reports the saved lead as a success', async () => {
  _resetDuplicateWindow()
  const saved = []; const r = fakeResend(500)
  const [, logs] = await quiet(() => api({ saveLead: async (l) => { saved.push(l); return { id: 'db-2' } } }, r.fetchImpl, async (post) => {
    const res = await post(form)
    assert.equal(res.status, 201)
    assert.deepEqual(await res.json(), { ok: true })
  }))
  assert.equal(saved.length, 1)
  assert.match(logs.join('\n'), /lead db-2 failed/)
})

test('API: a notifier that throws unexpectedly cannot break the response', async () => {
  const server = createApp({ leadsService: { saveLead: async () => ({ id: 'z' }) }, leadNotifier: { notifyNewLead: async () => { throw new Error('bug') } } }).listen(0)
  try {
    const [res] = await quiet(async () => {
      const r = await fetch(`http://localhost:${server.address().port}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      await new Promise((ok) => setTimeout(ok, 20))
      return r
    })
    assert.equal(res.status, 201)
  } finally { server.close() }
})

test('API: double submission saves both rows but sends one email', async () => {
  _resetDuplicateWindow()
  const saved = []; const r = fakeResend(200)
  await api({ saveLead: async (l) => { saved.push(l); return { id: 'db-' + saved.length } } }, r.fetchImpl, async (post) => {
    const [a, b] = await Promise.all([post(form), post(form)])
    assert.equal(a.status, 201); assert.equal(b.status, 201)
  })
  assert.equal(saved.length, 2) // storage behaviour is unchanged
  assert.equal(r.calls.length, 1)
})
