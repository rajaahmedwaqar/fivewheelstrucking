import { fetchText } from '../lib/http.js'
import { FEED_URL, parseFeed, selectRelevant } from './news/freightwaves.js'
import { marketRepo } from './marketRepo.js'

const ARCHIVE_AFTER_DAYS = 45

export async function syncNews({ repo = marketRepo, fetchFeed = () => fetchText(FEED_URL, { accept: 'application/rss+xml, application/xml, text/xml' }), now = new Date() } = {}) {
  const xml = await fetchFeed()
  const { articles, skipped } = parseFeed(xml, now)
  const relevant = selectRelevant(articles)
  const added = await repo.insertNews(relevant)
  // Archive only old articles (never delete): the site keeps showing the newest active ones.
  const archived = await repo.archiveNewsOlderThan(new Date(now.getTime() - ARCHIVE_AFTER_DAYS * 864e5).toISOString())
  return { fetched: articles.length, skipped, relevant: relevant.length, added, archived }
}

export async function getNews(limit, repo = marketRepo) {
  const rows = await repo.listNews(limit)
  return rows.map((r) => ({
    id: r.id, title: r.title, url: r.article_url, description: r.description,
    publisher: r.publisher, publishedAt: r.published_at, category: r.category,
  }))
}
