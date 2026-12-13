import { SITE, abs } from './site.js'

// Turns a page's metadata into a list of <head> tag descriptions. The same list is used twice:
// at build time (prerender.mjs writes it into each static HTML file) and in the browser (Page.jsx keeps the head
// in sync when the visitor navigates between pages). Every managed tag carries data-seo so it can be found again.
export function headSpecs({ path, title, description, noindex = false, ogType = 'website', image = SITE.image, imageAlt = SITE.imageAlt, jsonLd = [] }) {
  const url = path ? abs(path) : null // null: no canonical (error pages)
  const img = image.startsWith('http') ? image : abs(image)
  const specs = [{ key: 'description', tag: 'meta', attrs: { name: 'description', content: description } }]
  if (url) specs.push({ key: 'canonical', tag: 'link', attrs: { rel: 'canonical', href: url } })
  if (noindex) specs.push({ key: 'robots', tag: 'meta', attrs: { name: 'robots', content: 'noindex, follow' } })
  const og = {
    'og:site_name': SITE.name, 'og:locale': SITE.locale, 'og:type': ogType, 'og:title': title, 'og:description': description,
    ...(url && { 'og:url': url }), 'og:image': img, 'og:image:width': String(SITE.imageWidth), 'og:image:height': String(SITE.imageHeight), 'og:image:alt': imageAlt,
  }
  for (const [property, content] of Object.entries(og)) specs.push({ key: property, tag: 'meta', attrs: { property, content } })
  const tw = { 'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description, 'twitter:image': img, 'twitter:image:alt': imageAlt }
  for (const [name, content] of Object.entries(tw)) specs.push({ key: name, tag: 'meta', attrs: { name, content } })
  jsonLd.forEach((obj, i) => specs.push({ key: `ld-${i}`, tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(obj) }))
  return specs
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Build time: HTML string for the head (title + managed tags).
export function headHtml(meta) {
  const lines = [`<title>${esc(meta.title)}</title>`]
  for (const s of headSpecs(meta)) {
    const attrs = Object.entries({ ...s.attrs, 'data-seo': s.key }).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')
    // JSON-LD is JSON inside a script element: escape "<" so the text can never close the script tag.
    lines.push(s.tag === 'script' ? `<script ${attrs}>${s.text.replace(/</g, '\\u003c')}</script>` : `<${s.tag} ${attrs}>`)
  }
  return lines.join('\n    ')
}

// Browser: update the live document head to match the page that is now showing.
export function applyHead(meta) {
  document.title = meta.title
  const wanted = headSpecs(meta)
  const keep = new Set(wanted.map((s) => s.key))
  document.head.querySelectorAll('[data-seo]').forEach((el) => { if (!keep.has(el.dataset.seo)) el.remove() })
  for (const s of wanted) {
    let el = document.head.querySelector(`[data-seo="${CSS.escape(s.key)}"]`)
    if (!el) { el = document.createElement(s.tag); el.dataset.seo = s.key; document.head.appendChild(el) }
    for (const [k, v] of Object.entries(s.attrs)) if (el.getAttribute(k) !== v) el.setAttribute(k, v)
    if (s.text !== undefined && el.textContent !== s.text) el.textContent = s.text
  }
}
