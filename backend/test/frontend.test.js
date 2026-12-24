import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createApp } from '../src/app.js'

// A tiny fake "prerendered site" so the URL rules can be tested without building the frontend.
function makeDist() {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'fw-dist-'))
  fs.mkdirSync(path.join(dist, 'blog'))
  fs.mkdirSync(path.join(dist, 'assets'))
  fs.writeFileSync(path.join(dist, 'index.html'), '<h1>home</h1>')
  fs.writeFileSync(path.join(dist, 'about.html'), '<h1>about</h1>')
  fs.writeFileSync(path.join(dist, 'blog.html'), '<h1>blog</h1>')
  fs.writeFileSync(path.join(dist, 'blog', 'post.html'), '<h1>post</h1>')
  fs.writeFileSync(path.join(dist, '404.html'), '<h1>not found</h1>')
  fs.writeFileSync(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n')
  fs.writeFileSync(path.join(dist, 'assets', 'index-abcd1234.js'), 'x')
  fs.writeFileSync(path.join(dist, 'assets', 'logo.jpg'), 'x')
  fs.mkdirSync(path.join(dist, 'assets', 'fonts'))
  fs.writeFileSync(path.join(dist, 'assets', 'fonts', 'inter.woff2'), 'x')
  fs.writeFileSync(path.join(dist, 'routes.json'), JSON.stringify(['/', '/about', '/blog', '/blog/post']))
  return dist
}

async function withSite(fn) {
  const dist = makeDist()
  const server = createApp({ frontendDist: dist }).listen(0)
  const base = `http://localhost:${server.address().port}`
  try { await fn((p, init = {}) => fetch(base + p, { redirect: 'manual', ...init })) }
  finally { server.close(); fs.rmSync(dist, { recursive: true, force: true }) }
}

test('pages are served at one clean URL with their own HTML', async () => {
  await withSite(async (get) => {
    for (const [p, text] of [['/', 'home'], ['/about', 'about'], ['/blog', 'blog'], ['/blog/post', 'post']]) {
      const res = await get(p)
      assert.equal(res.status, 200, p)
      assert.match(await res.text(), new RegExp(`<h1>${text}</h1>`))
    }
  })
})

test('duplicate URL forms 301 to the clean address (trailing slash, .html, index.html, query kept)', async () => {
  await withSite(async (get) => {
    const cases = [['/about/', '/about'], ['/about.html', '/about'], ['/index.html', '/'], ['/blog/post.html', '/blog/post'], ['/about/?ref=x', '/about?ref=x']]
    for (const [from, to] of cases) {
      const res = await get(from)
      assert.equal(res.status, 301, from)
      assert.equal(res.headers.get('location'), to, from)
    }
  })
})

test('redirects never leave the site (no open redirect via //host or /\\host)', async () => {
  await withSite(async (get) => {
    for (const p of ['//evil.com/', '//evil.com.html', '/\\evil.com/', '///evil.com/', '//evil.com/?x=1']) {
      const res = await get(p)
      const to = res.headers.get('location')
      if (to === null) continue // not redirected at all is fine
      assert.match(to, /^\/(?![/\\])/, `${p} -> ${to}`)
      assert.equal(new URL(to, 'https://site.test').host, 'site.test', `${p} -> ${to}`)
    }
  })
})

test('the old blog URL 301s to its new address', async () => {
  await withSite(async (get) => {
    for (const old of ['/blog-post-sample', '/blog-post-sample.html']) {
      const res = await get(old)
      assert.equal(res.status, 301)
      assert.equal(res.headers.get('location'), '/blog/how-to-read-a-rate-confirmation')
    }
  })
})

test('unknown addresses return the 404 page with a real 404 status (not the home page)', async () => {
  await withSite(async (get) => {
    for (const p of ['/nope', '/blog/nope', '/about/extra']) {
      const res = await get(p)
      assert.equal(res.status, 404, p)
      assert.match(await res.text(), /not found/)
    }
  })
})

test('robots.txt, assets and cache headers', async () => {
  await withSite(async (get) => {
    assert.equal((await get('/robots.txt')).status, 200)
    assert.match((await get('/assets/index-abcd1234.js')).headers.get('cache-control'), /immutable/)
    assert.match((await get('/assets/logo.jpg')).headers.get('cache-control'), /max-age=2592000/)
    assert.match((await get('/assets/fonts/inter.woff2')).headers.get('cache-control'), /max-age=31536000, immutable/)
    assert.equal((await get('/about')).headers.get('cache-control'), 'no-cache')
  })
})

test('API responses are marked noindex and unknown API paths stay JSON 404s', async () => {
  await withSite(async (get) => {
    const res = await get('/api/nothing-here')
    assert.equal(res.status, 404)
    assert.match(res.headers.get('x-robots-tag'), /noindex/)
    assert.match(res.headers.get('content-type'), /json/)
  })
})

test('CANONICAL_HOST: www twin 301s to the bare domain (path and query kept); API and other hosts untouched', async () => {
  const http = await import('node:http')
  process.env.CANONICAL_HOST = 'fivewheelstrucking.com'
  try {
    await withSite(async (get) => {
      const port = new URL((await get('/')).url).port
      const req = (p, host, method = 'GET') => new Promise((resolve, reject) => {
        http.request({ host: 'localhost', port, path: p, method, headers: { Host: host } }, (res) => { res.resume(); resolve(res) }).on('error', reject).end()
      })
      let r = await req('/about?x=1', 'www.fivewheelstrucking.com')
      assert.equal(r.statusCode, 301)
      assert.equal(r.headers.location, 'https://fivewheelstrucking.com/about?x=1')
      assert.equal((await req('/about', 'fivewheelstrucking.com')).statusCode, 200)
      assert.equal((await req('/api/health', 'www.fivewheelstrucking.com')).statusCode, 200)
      assert.equal((await req('/about', 'localhost')).statusCode, 200)
      r = await req('//evil.com/', 'www.fivewheelstrucking.com')
      assert.equal(new URL(r.headers.location).host, 'fivewheelstrucking.com')
    })
  } finally { delete process.env.CANONICAL_HOST }
})
