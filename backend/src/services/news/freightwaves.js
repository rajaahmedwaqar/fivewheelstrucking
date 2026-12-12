import { XMLParser, XMLValidator } from 'fast-xml-parser'
import { decodeEntities, htmlToText, normalizeArticleUrl, truncate } from '../../lib/text.js'

export const FEED_URL = 'https://www.freightwaves.com/feed'
export const PUBLISHER = 'FreightWaves'
const HOSTS = ['freightwaves.com']

// ---------------------------------------------------------------------------
// Relevance: FiveWheels' audience is carriers and owner-operators. FreightWaves also covers ocean, air, rail,
// parcel and e-commerce, so each article is scored from its categories + title + excerpt.
// ---------------------------------------------------------------------------
const STRONG_CATEGORIES = ['trucking', 'truckload', 'drivers & workforce', 'compliance & regulation', 'inside sonar', 'sonar sitreps']
const OFFTOPIC_CATEGORIES = ['maritime', 'air cargo', 'rail', 'parcel & last mile', 'e-commerce & fulfillment', 'warehousing', 'infrastructure & reindustrialization', 'cross-border (mexico/canada)']
const BLOCKED_CATEGORIES = ['sponsored insights', 'sponsored content', 'sponsored']

const KEYWORDS = [
  /\btruck(s|ing|er|ers|load)?\b/i, /\bcarriers?\b/i, /\bowner[- ]operators?\b/i, /\bdrivers?\b/i, /\bcdls?\b/i,
  /\bfmcsa\b/i, /\bdiesel\b/i, /\bfuel\b/i, /\b(spot|contract|freight|linehaul) rates?\b/i, /\bload boards?\b/i,
  /\bbrokers?\b/i, /\bbrokerage\b/i, /\bdouble[- ]brokering\b/i, /\bdetention\b/i, /\bltl\b/i, /\btl\b/i, /\bflatbed\b/i, /\breefer\b/i,
  /\bdry van\b/i, /\bhours[- ]of[- ]service\b/i, /\bhos\b/i, /\beld(s)?\b/i, /\bcargo theft\b/i, /\bfreight\b/i, /\bcapacity\b/i,
  /\btenders?\b/i, /\bsonar\b/i, /\bweigh station\b/i, /\bhighway\b/i, /\btolls?\b/i,
]
// Fuel prices and FMCSA rules are the core of what FiveWheels' audience needs: counted once more in a title.
const HEAVY = [/\bdiesel\b/i, /\bfuel\b/i, /\bfmcsa\b/i, /\bowner[- ]operators?\b/i]
const OFFTOPIC_TITLE = [/\bcontainers?\b/i, /\bocean\b/i, /\bvessels?\b/i, /\bport of\b/i, /\bairlines?\b/i, /\bair cargo\b/i, /\bfreighter\b/i, /\brail\b/i, /\bteus?\b/i, /\blast[- ]mile\b/i, /\be-?commerce\b/i]

export function relevanceScore({ title, description, categories }) {
  const cats = categories.map((c) => c.toLowerCase())
  if (cats.some((c) => BLOCKED_CATEGORIES.includes(c))) return -99
  const strongCat = cats.some((c) => STRONG_CATEGORIES.includes(c))
  let score = strongCat ? 3 : 0
  score += 2 * KEYWORDS.filter((re) => re.test(title)).length + HEAVY.filter((re) => re.test(title)).length
  score += Math.min(KEYWORDS.filter((re) => re.test(description)).length, 2)
  if (!strongCat && cats.some((c) => OFFTOPIC_CATEGORIES.includes(c))) score -= 3
  if (!strongCat) score -= 2 * OFFTOPIC_TITLE.filter((re) => re.test(title)).length
  return score
}
export const RELEVANCE_THRESHOLD = 4

// ---------------------------------------------------------------------------
// Parsing. Everything from the feed is untrusted: validated, converted to plain text, and size-limited.
// The feed also carries each article's FULL body (content:encoded); it is deliberately never read.
// ---------------------------------------------------------------------------
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  processEntities: false, // we decode once, ourselves (decodeEntities), for titles and descriptions alike
  trimValues: true,
  isArray: (name) => name === 'item' || name === 'category' || name === 'media:content',
})

const text = (v) => (typeof v === 'object' && v !== null ? String(v['#text'] ?? '') : String(v ?? ''))

export function parseFeed(xml, now = new Date()) {
  const valid = XMLValidator.validate(xml)
  if (valid !== true) throw new Error(`Feed is not valid XML: ${valid.err?.msg ?? 'unknown error'}`)
  const items = parser.parse(xml)?.rss?.channel?.item
  if (!Array.isArray(items) || items.length === 0) throw new Error('Feed has no items (unexpected format)')

  const articles = []
  let skipped = 0
  for (const it of items) {
    const url = normalizeArticleUrl(decodeEntities(text(it.link)), HOSTS)
    const title = htmlToText(text(it.title))
    const published = new Date(text(it.pubDate))
    // Never invent data: an item without a valid URL, title or real publication date is skipped, not repaired.
    if (!url || !title || Number.isNaN(published.getTime()) || published.getTime() > now.getTime() + 24 * 3600 * 1000) { skipped++; continue }

    const categories = (it.category ?? []).map((c) => htmlToText(text(c))).filter(Boolean)
    const firstParagraph = text(it.description).match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? text(it.description)
    const description = truncate(htmlToText(firstParagraph).replace(/\s*\[…\]\s*$|\s*\[&#8230;\]\s*$/, '…'), 240)
    const guid = htmlToText(text(it.guid))

    articles.push({
      external_id: guid ? guid.slice(0, 200) : null,
      title: truncate(title, 300),
      article_url: url,
      description: description || null,
      image_url: null, // the site shows text-only headlines: images are deliberately not imported
      publisher: PUBLISHER,
      published_at: published.toISOString(),
      category: categories.find((c) => !['news', 'top stories', 'analysis & insights', 'modes'].includes(c.toLowerCase())) ?? categories[0] ?? null,
      _score: relevanceScore({ title, description, categories }),
    })
  }
  return { articles, skipped }
}

export function selectRelevant(articles) {
  const seen = new Set()
  return articles
    .filter((a) => a._score >= RELEVANCE_THRESHOLD && !seen.has(a.article_url) && seen.add(a.article_url))
    .map(({ _score, ...row }) => row)
}
