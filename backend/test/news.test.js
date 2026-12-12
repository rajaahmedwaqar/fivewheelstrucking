import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { parseFeed, selectRelevant } from '../src/services/news/freightwaves.js'
import { syncNews, getNews } from '../src/services/newsService.js'
import { htmlToText, normalizeArticleUrl } from '../src/lib/text.js'

const xml = fs.readFileSync(new URL('./fixtures/feed.xml', import.meta.url), 'utf8')
const NOW = new Date('2026-12-12T12:00:00Z')

test('parseFeed: cleans text, normalizes URLs, never reads the full article body', () => {
  const { articles, skipped } = parseFeed(xml, NOW)
  const a = articles.find((x) => x.title.startsWith('FMCSA proposes'))
  assert.equal(a.title, 'FMCSA proposes new rules for owner-operators – what carriers need to know')
  assert.equal(a.article_url, 'https://www.freightwaves.com/news/fmcsa-new-rules') // no query, hash or trailing slash
  assert.equal(a.published_at, '2026-12-11T21:15:02.000Z') // the publisher's real date, unchanged
  assert.equal(a.publisher, 'FreightWaves')
  assert.equal(a.image_url, null) // text-only ticker: the feed's image is not imported
  assert.ok(a.description.startsWith('Drivers & carriers face new rules'))
  assert.ok(!a.description.includes('alert(1)'), 'script content is removed, not just its tags')
  assert.ok(!a.description.includes('<script'), 'no markup survives')
  assert.ok(!a.description.includes('appeared first on'), 'only the excerpt paragraph is used')
  assert.ok(!JSON.stringify(articles).includes('SECRET-TEXT-SHOULD-NEVER-BE-STORED'), 'full article text is never stored')
  assert.equal(skipped, 4) // bad date, foreign host, javascript: link, far-future date
})

test('parseFeed: no image URLs are ever imported', () => {
  const { articles } = parseFeed(xml, NOW)
  assert.ok(articles.every((x) => x.image_url === null))
  assert.ok(!JSON.stringify(articles).includes('.jpg'))
})

test('relevance: trucking kept; ocean and sponsored dropped; duplicate URL collapsed', () => {
  const titles = selectRelevant(parseFeed(xml, NOW).articles).map((a) => a.title)
  assert.equal(titles.length, 2)
  assert.ok(titles.some((t) => t.startsWith('FMCSA proposes')))
  assert.ok(titles.some((t) => t.startsWith('Diesel falls')))
  assert.ok(!titles.some((t) => /container|Sponsored|Same article/.test(t)))
})

test('malformed feeds are rejected with a clear error', () => {
  assert.throws(() => parseFeed('<rss><channel><item><title>x</item>', NOW), /not valid XML/)
  assert.throws(() => parseFeed('<html><body>Cloudflare challenge</body></html>', NOW), /no items|not valid/)
  assert.throws(() => parseFeed('<rss><channel><title>empty</title></channel></rss>', NOW), /no items/)
})

test('text helpers: entities decoded, tags removed, unsafe URLs refused', () => {
  assert.equal(htmlToText('<p>a &amp; b &#8217;s <i>x</i><script>bad()</script></p>'), 'a & b ’s x')
  assert.equal(normalizeArticleUrl('http://www.freightwaves.com/x', ['freightwaves.com']), null)
  assert.equal(normalizeArticleUrl('https://user:pw@www.freightwaves.com/x', ['freightwaves.com']), null)
  assert.equal(normalizeArticleUrl('https://freightwaves.com.evil.example/x', ['freightwaves.com']), null)
  assert.equal(normalizeArticleUrl('https://www.freightwaves.com/x/#h', ['freightwaves.com']), 'https://www.freightwaves.com/x')
})

test('syncNews: stores only relevant new articles, reports counts, archives old ones (never deletes)', async () => {
  const stored = new Map()
  const repo = {
    insertNews: async (rows) => { let n = 0; for (const r of rows) if (!stored.has(r.article_url)) { stored.set(r.article_url, r); n++ } return n },
    archiveNewsOlderThan: async (iso) => { repo.cutoff = iso; return 3 },
  }
  const run = () => syncNews({ repo, fetchFeed: async () => xml, now: NOW })
  const first = await run()
  assert.deepEqual(first, { fetched: 5, skipped: 4, relevant: 2, added: 2, archived: 3 })
  assert.equal(repo.cutoff, new Date(NOW.getTime() - 45 * 864e5).toISOString())
  const second = await run() // same feed again: nothing is re-imported
  assert.equal(second.added, 0)
  assert.equal(stored.size, 2)
})

test('syncNews: a failing feed throws and writes nothing', async () => {
  let wrote = false
  const repo = { insertNews: async () => { wrote = true }, archiveNewsOlderThan: async () => { wrote = true } }
  await assert.rejects(syncNews({ repo, fetchFeed: async () => { throw new Error('HTTP 503 from www.freightwaves.com') } }), /503/)
  await assert.rejects(syncNews({ repo, fetchFeed: async () => '<html>blocked</html>' }))
  assert.equal(wrote, false)
})

test('getNews maps database rows to the public shape', async () => {
  const rows = [{ id: '1', title: 't', article_url: 'https://www.freightwaves.com/a', description: 'd', publisher: 'FreightWaves', published_at: '2026-12-11T00:00:00Z', category: 'Trucking' }]
  const out = await getNews(5, { listNews: async (n) => { assert.equal(n, 5); return rows } })
  assert.deepEqual(out[0], { id: '1', title: 't', url: 'https://www.freightwaves.com/a', description: 'd', publisher: 'FreightWaves', publishedAt: '2026-12-11T00:00:00Z', category: 'Trucking' })
})
