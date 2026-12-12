// Turning untrusted feed content into safe plain text and safe URLs. The site only ever renders these as text
// (React escapes it) or as link targets that passed isSafeHost below - never as HTML.

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', copy: '©', reg: '®', trade: '™', euro: '€', pound: '£' }

export function decodeEntities(s) {
  return String(s ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ''
    }
    return NAMED[e.toLowerCase()] ?? m
  })
}

// HTML -> plain text. Tags are removed (not escaped), entities decoded, whitespace collapsed.
export function htmlToText(html) {
  return decodeEntities(
    String(html ?? '')
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]*>/g, ' '),
  )
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function truncate(s, max) {
  if (s.length <= max) return s
  const cut = s.slice(0, max)
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), max * 0.6)).replace(/[\s,.;:–—-]+$/, '') + '…'
}

const hostMatches = (host, allowed) => allowed.some((d) => host === d || host.endsWith('.' + d))

// Returns a normalized https URL on an allowed host, or null. Normalizing (no query/hash/trailing slash)
// makes the same article always produce the same string, which is what prevents duplicates.
export function normalizeArticleUrl(raw, allowedHosts) {
  try {
    const u = new URL(String(raw).trim())
    if (u.protocol !== 'https:' || u.username || u.password || !hostMatches(u.hostname.toLowerCase(), allowedHosts)) return null
    const path = u.pathname.replace(/\/+$/, '') || '/'
    return `https://${u.hostname.toLowerCase()}${path}`
  } catch {
    return null
  }
}
