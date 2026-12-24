import fs from 'node:fs'
import path from 'node:path'
import express from 'express'

// Old URLs that must keep working: 301 to the current address so search engines transfer the page to its new URL.
const MOVED = {
  '/blog-post-sample': '/blog/how-to-read-a-rate-confirmation',
}

// Serves the prerendered site (frontend/dist, written by `npm run build` in the frontend) with search-friendly URLs:
//  - one address per page: /about, never /about/, /about.html or /index.html (all of those 301 to the clean address),
//  - real pages answer 200 with their own prerendered HTML; unknown addresses get the 404 page with a real 404 status,
//  - hashed JS/CSS are cached for a year, HTML is always revalidated.
export function createFrontendHandler(dist) {
  const router = express.Router()
  const readPages = () => {
    try { return new Set(JSON.parse(fs.readFileSync(path.join(dist, 'routes.json'), 'utf8'))) } catch { return new Set() }
  }
  const pages = readPages()
  const redirect = (req, res, to) => {
    const q = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : ''
    // Always a path on this site: "//evil.com" or "/\evil.com" would make browsers leave the site (open redirect).
    res.redirect(301, '/' + to.replace(/^[/\\]+/, '') + q)
  }

  router.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next()
    let p = req.path
    if (MOVED[p] || MOVED[p.replace(/\.html$/, '')]) return redirect(req, res, MOVED[p] || MOVED[p.replace(/\.html$/, '')])
    if (p === '/404.html') return next()
    if (/\.html$/.test(p)) { p = p.slice(0, -5); return redirect(req, res, p === '/index' ? '/' : p) }
    if (p.length > 1 && p.endsWith('/')) return redirect(req, res, p.replace(/\/+$/, '') || '/')
    if (pages.has(p)) {
      res.set('Cache-Control', 'no-cache')
      return res.sendFile(path.join(dist, p === '/' ? 'index.html' : `${p.slice(1)}.html`))
    }
    next()
  })

  router.use(express.static(dist, {
    index: false,
    redirect: false,
    setHeaders(res, file) {
      // Hashed JS/CSS: the name changes whenever the content does, so cache for a year.
      // Fonts: fixed files; cache for a year (give a replacement font a new file name).
      // Other assets (images, video): 30 days; when replacing one, give it a new file name so visitors get it at once.
      if (/[\\/]assets[\\/].+-[\w-]{8}\.(js|css)$/.test(file)) res.set('Cache-Control', 'public, max-age=31536000, immutable')
      else if (/[\\/]assets[\\/]fonts[\\/]/.test(file)) res.set('Cache-Control', 'public, max-age=31536000, immutable')
      else if (/[\\/]assets[\\/]/.test(file)) res.set('Cache-Control', 'public, max-age=2592000')
      else res.set('Cache-Control', 'no-cache')
    },
  }))

  // Anything else is a missing page.
  router.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next()
    res.status(404).set('Cache-Control', 'no-cache').sendFile(path.join(dist, '404.html'), (err) => { if (err) next() })
  })
  return router
}
