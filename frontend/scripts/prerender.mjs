// Static prerender. Runs after `vite build` and `vite build --ssr`:
//   1. renders every route in src/seo/routes.js to HTML (so crawlers get real content and metadata without running JS),
//   2. writes one file per page (about -> dist/about.html, blog/x -> dist/blog/x.html) plus dist/404.html,
//   3. generates sitemap.xml, robots.txt and llms.txt for the configured site URL,
//   4. fails the build on missing/duplicate titles or descriptions, a wrong number of <h1>, or a missing page.
// The React app then hydrates the prerendered HTML in the browser (src/main.jsx).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')
if (!fs.existsSync(path.join(dist, 'index.html')) || !fs.existsSync(ssrEntry)) {
  console.error('prerender: run `vite build` and `vite build --ssr src/entry-server.jsx --outDir dist-ssr` first (npm run build does both).')
  process.exit(1)
}

const { render, headHtml, ROUTES, ARTICLES, SITE, SITE_URL, SITE_URL_IS_PLACEHOLDER, preloadAllPages, pageFor } = await import(pathToFileURL(ssrEntry).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
await preloadAllPages() // every page's code is loaded, so each render below is the complete page

// Each page's code is a separate file (src/pages.js). Vite's manifest says which file (and shared chunks) a page needs,
// so every HTML page asks the browser to download them right away, in parallel with the main script.
const manifestFile = path.join(dist, '.vite', 'manifest.json')
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'))
const entryFiles = new Set()
for (const e of Object.values(manifest).filter((m) => m.isEntry)) { entryFiles.add(e.file); (e.imports || []).forEach((k) => entryFiles.add(manifest[k].file)) }
function pageModules(srcFile) {
  const out = new Set()
  const add = (key) => { const m = manifest[key]; if (!m || entryFiles.has(m.file) || out.has(m.file)) return; out.add(m.file); (m.imports || []).forEach(add) }
  if (!manifest[srcFile]) throw new Error(`prerender: ${srcFile} is not in the Vite manifest`)
  add(srcFile)
  return [...out].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)
}

const problems = []
const seen = { title: new Map(), description: new Map() }
const written = []

// Site-verification meta tags are only emitted when the owner supplies the real token from Search Console / Bing.
const verification = [
  process.env.GOOGLE_SITE_VERIFICATION && `<meta name="google-site-verification" content="${process.env.GOOGLE_SITE_VERIFICATION}">`,
  process.env.BING_SITE_VERIFICATION && `<meta name="msvalidate.01" content="${process.env.BING_SITE_VERIFICATION}">`,
].filter(Boolean)

function buildPage(html, meta, route) {
  let out = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta name="description"[^>]*>\s*/i, '')
  const head = [
    headHtml(meta),
    ...pageModules(pageFor(route).file),
    ...verification,
    // Without JavaScript the scroll-reveal animation would leave sections invisible, so show everything.
    '<noscript><style>.reveal{opacity:1!important;transform:none!important}</style></noscript>',
  ]
  if (meta.path === '/') head.push('<link rel="preload" as="image" type="image/webp" imagesrcset="/assets/hero-poster-640.webp 640w, /assets/hero-poster-960.webp 960w, /assets/hero-poster.webp 1280w" imagesizes="100vw" media="(max-width: 767px)" fetchpriority="high">')
  out = out.replace('</head>', `    ${head.join('\n    ')}\n  </head>`)
  if (!out.includes('<div id="root"></div>')) throw new Error('index.html template has no empty <div id="root"></div>')
  return out.replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

function write(file, content) {
  const target = path.join(dist, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
  written.push(file)
}

const indexable = []
for (const { path: route, priority } of ROUTES) {
  const { html, meta } = render(route)
  if (!meta) { problems.push(`${route}: the page did not declare <Page> metadata`); continue }
  const h1 = (html.match(/<h1[\s>]/g) || []).length
  if (h1 !== 1) problems.push(`${route}: expected exactly one <h1>, found ${h1}`)
  if (meta.path !== route) problems.push(`${route}: canonical path is ${meta.path}`)
  if (meta.title.length > 70) problems.push(`${route}: title is ${meta.title.length} characters (keep it under about 60-70)`)
  if (meta.description.length < 70 || meta.description.length > 160) problems.push(`${route}: description is ${meta.description.length} characters (aim for 70-160)`)
  for (const k of ['title', 'description']) {
    if (seen[k].has(meta[k])) problems.push(`${route}: duplicate ${k} (also used by ${seen[k].get(meta[k])})`)
    seen[k].set(meta[k], route)
  }
  write(route === '/' ? 'index.html' : `${route.slice(1)}.html`, buildPage(html, meta, route))
  if (!meta.noindex) indexable.push({ route, priority })
}

// 404 page (served with a real 404 status by the host / Express).
{
  const { html, meta } = render('/__not-found__')
  if (!meta?.noindex) problems.push('404 page must be noindex')
  write('404.html', buildPage(html, meta, '/__not-found__'))
}

// Sitemap: indexable pages only. Articles carry their real publication date as <lastmod>; other pages have no
// reliable modification date, so none is invented for them.
const urlOf = (r) => SITE_URL + (r === '/' ? '/' : r)
const articleDate = new Map(ARTICLES.map((a) => [a.path, a.date]))
const lastmod = (r) => (articleDate.get(r) ? `\n    <lastmod>${articleDate.get(r)}</lastmod>` : '')
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map(({ route, priority }) => `  <url>\n    <loc>${urlOf(route)}</loc>${lastmod(route)}\n    <priority>${priority.toFixed(1)}</priority>\n  </url>`).join('\n')}
</urlset>
`)

// robots.txt: everything public is open to all crawlers, including search and AI-search crawlers (GPTBot, OAI-SearchBot,
// PerplexityBot, Google-Extended, ClaudeBot and others are not blocked). Only the API is excluded.
write('robots.txt', `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`)

// llms.txt: a short plain-text summary of the site for AI tools. It is a convention, not a ranking or citation guarantee.
write('llms.txt', `# FiveWheels Trucking

> FiveWheels Trucking is a truck dispatch service for owner-operators, small fleets and new motor carrier authorities. We find loads, negotiate rates, vet brokers and handle paperwork and invoicing. Carriers keep their own authority and approve every load. FiveWheels is not a motor carrier or a freight broker and does not haul freight.

## About the service
- Customers: owner-operators, small fleets (roughly two to twenty trucks) and new authorities.
- Equipment: dry van, reefer, flatbed, hotshot, box truck and power only.
- Coverage: carriers across the contiguous United States (Northeast, Midwest, South and West).
- Pricing: a percentage of the gross on loads we book, set by equipment type. No setup fees and no long-term contract.

## Key pages
- [Truck dispatch services](${SITE_URL}/services): what a dispatcher handles for you.
- [Pricing](${SITE_URL}/pricing): percentage-of-gross fees by equipment type.
- [How it works](${SITE_URL}/how-it-works): carrier setup in four steps.
- [What is truck dispatch? A guide for owner-operators](${SITE_URL}/truck-dispatch-guide): how dispatching works, dispatch vs. freight broker, what to look for.
- [FAQ](${SITE_URL}/faq): cost, contracts, authority, new MCs, paperwork, detention and TONU.
- [Areas we serve](${SITE_URL}/areas-we-serve): regions and popular lanes.
- [Contact](${SITE_URL}/contact): talk to a dispatcher.

## Articles
${ARTICLES.map((a) => `- [${a.title}](${SITE_URL}${a.path}): ${a.description}`).join("\n")}
${contactLines()}`)

// Only verified contact facts (SITE.verified) are listed; nothing is written while they are empty.
function contactLines() {
  const { telephone, email, address: a } = SITE.verified
  const lines = [
    telephone && `- Phone: ${telephone} (dispatch desk open 24/7)`,
    email && `- Email: ${email}`,
    a && `- Address: ${[a.streetAddress, a.addressLocality, `${a.addressRegion} ${a.postalCode || ''}`.trim()].join(', ')}`,
  ].filter(Boolean)
  return lines.length ? `\n## Contact\n${lines.join('\n')}\n` : ''
}

// The manifest was only needed above; it is not part of the website.
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })

// List of clean page paths, so the Express server can serve them without a ".html" and answer anything else with 404.
write('routes.json', JSON.stringify(ROUTES.map((r) => r.path)))

if (SITE_URL_IS_PLACEHOLDER) {
  console.warn(`\nprerender: WARNING - the site address is ${SITE_URL}, which is not a public domain: canonical URLs, sitemap and\n           Open Graph point there. Unset VITE_SITE_URL (or set it to the real domain) before deploying.\n`)
}
if (problems.length) {
  console.error('prerender: SEO checks failed:\n - ' + problems.join('\n - '))
  process.exit(1)
}
console.log(`prerender: wrote ${written.length} files (${ROUTES.length} pages + 404, sitemap with ${indexable.length} URLs, robots.txt, llms.txt)`)
