import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'
import { HttpError } from '../src/lib/HttpError.js'

const valid = { name: '  Test  Driver ', phone: '(555) 555-1234', mcdot: 'mc 123456', equipment: 'Reefer', trucks: '3', lanes: 'TX to SE', message: '', website: '', source: 'contact' }

const noNotifier = { notifyNewLead: async () => ({ sent: false }) } // these tests never send email

async function withServer(leadsService, fn) {
  const server = createApp({ leadsService, leadNotifier: noNotifier }).listen(0)
  const base = `http://localhost:${server.address().port}`
  try { await fn((path, body, init = {}) => fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), ...init })) }
  finally { server.close() }
}

test('valid lead is cleaned and passed to the service; 201', async () => {
  const saved = []
  await withServer({ saveLead: async (l) => { saved.push(l) } }, async (post) => {
    const res = await post('/api/leads', valid)
    assert.equal(res.status, 201)
    assert.deepEqual(await res.json(), { ok: true })
  })
  assert.deepEqual(saved, [{ source: 'contact', name: 'Test Driver', phone: '(555) 555-1234', mc_dot: 'MC 123456', equipment: 'Reefer', trucks: 3, lanes: 'TX to SE', message: null }])
})

test('invalid input -> 422 with per-field errors, nothing saved', async () => {
  let calls = 0
  await withServer({ saveLead: async () => { calls++ } }, async (post) => {
    const res = await post('/api/leads', { name: '', phone: '555', mcdot: 'abc', equipment: 'Spaceship', trucks: '900', source: 'x' })
    assert.equal(res.status, 422)
    const body = await res.json()
    assert.deepEqual(Object.keys(body.fields).sort(), ['equipment', 'mcdot', 'name', 'phone', 'source', 'trucks'])
  })
  assert.equal(calls, 0)
})

test('padded phone / MC-DOT values longer than the database allows -> 422, not a failed insert', async () => {
  let calls = 0
  await withServer({ saveLead: async () => { calls++ } }, async (post) => {
    const res = await post('/api/leads', { ...valid, phone: '('.repeat(5000) + '5550100000', mcdot: 'MC' + '#'.repeat(2000) + '123456' })
    assert.equal(res.status, 422)
    assert.deepEqual(Object.keys((await res.json()).fields).sort(), ['mcdot', 'phone'])
  })
  assert.equal(calls, 0)
})

test('non-object bodies are rejected and nothing is saved', async () => {
  let calls = 0
  await withServer({ saveLead: async () => { calls++ } }, async (post) => {
    assert.equal((await post('/api/leads', null)).status, 400) // express strict JSON parsing
    assert.equal((await post('/api/leads', [])).status, 422)
    assert.equal((await post('/api/leads', 'text')).status, 400)
  })
  assert.equal(calls, 0)
})

test('honeypot: looks like success but stores nothing', async () => {
  let calls = 0
  await withServer({ saveLead: async () => { calls++ } }, async (post) => {
    const res = await post('/api/leads', { ...valid, website: 'http://spam.example' })
    assert.equal(res.status, 201)
  })
  assert.equal(calls, 0)
})

test('storage failure is never reported as success', async () => {
  const orig = console.error; console.error = () => {}
  try {
    await withServer({ saveLead: async () => { throw new HttpError(500, 'Could not save your details.', { log: 'db down' }) } }, async (post) => {
      const res = await post('/api/leads', valid)
      assert.equal(res.status, 500)
      assert.deepEqual(await res.json(), { error: 'Could not save your details.' })
    })
  } finally { console.error = orig }
})

test('unexpected errors do not leak details', async () => {
  const orig = console.error; console.error = () => {}
  try {
    await withServer({ saveLead: async () => { throw new Error('secret connection string') } }, async (post) => {
      const res = await post('/api/leads', valid)
      assert.equal(res.status, 500)
      assert.ok(!(await res.text()).includes('secret'))
    })
  } finally { console.error = orig }
})

test('bad JSON -> 400, unknown route -> 404', async () => {
  await withServer({ saveLead: async () => {} }, async (post) => {
    assert.equal((await post('/api/leads', {}, { body: '{oops' })).status, 400)
    assert.equal((await post('/api/nope', {})).status, 404)
  })
})
