import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import compression from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import { createLeadsController } from './controllers/leadsController.js'
import { createLeadsRouter } from './routes/leads.js'
import { createMarketController } from './controllers/marketController.js'
import { createInternalRouter, createPublicMarketRouter } from './routes/market.js'
import * as defaultLeadsService from './services/leadsService.js'
import * as defaultLeadNotifier from './services/notifyService.js'
import * as defaultNewsService from './services/newsService.js'
import * as defaultDieselService from './services/dieselService.js'
import * as defaultSyncService from './services/syncService.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { createFrontendHandler } from './middleware/frontend.js'

// leadsService is injectable so tests can run without a database.
export function createApp({
  leadsService = defaultLeadsService,
  leadNotifier = defaultLeadNotifier,
  newsService = defaultNewsService,
  dieselService = defaultDieselService,
  syncService = defaultSyncService,
  frontendDist = null, // tests pass a folder; in production SERVE_FRONTEND=1 uses ../frontend/dist
} = {}) {
  const app = express()

  // Set TRUST_PROXY=1 when deployed behind a reverse proxy so rate limiting sees real visitor IPs.
  if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY)
  app.disable('x-powered-by')

  // One address for the website: with CANONICAL_HOST=fivewheelstrucking.com, page requests to
  // www.fivewheelstrucking.com get a 301 to the same path on fivewheelstrucking.com (or the other way round when
  // CANONICAL_HOST starts with "www."). Only the www/non-www twin is redirected; the API and other hosts are untouched.
  const canonicalHost = process.env.CANONICAL_HOST?.trim().toLowerCase()
  if (canonicalHost) {
    app.use((req, res, next) => {
      const host = (req.hostname || '').toLowerCase()
      const twin = host === `www.${canonicalHost}` || `www.${host}` === canonicalHost
      if (!twin || req.path.startsWith('/api/') || (req.method !== 'GET' && req.method !== 'HEAD')) return next()
      res.redirect(301, `https://${canonicalHost}${req.originalUrl}`)
    })
  }
  // Default helmet CSP, plus video embeds (YouTube / Vimeo) and podcast players (Spotify / Apple) for Driver Stories.
  app.use(helmet({
    contentSecurityPolicy: {
      directives: { 'frame-src': ["'self'", 'https://www.youtube-nocookie.com', 'https://player.vimeo.com', 'https://open.spotify.com', 'https://embed.podcasts.apple.com'] },
    },
  }))

  const origins = (process.env.FRONTEND_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim())
  app.use(cors({ origin: origins, methods: ['POST', 'GET'] }))
  app.use(express.json({ limit: '16kb' }))

  // The API is for the website, not for search results.
  app.use('/api', (req, res, next) => { res.set('X-Robots-Tag', 'noindex, nofollow'); next() })

  app.get('/api/health', (req, res) => res.json({ ok: true }))
  app.use('/api/leads', createLeadsRouter(createLeadsController({ leadsService, leadNotifier })))

  const market = createMarketController({ newsService, dieselService, syncService })
  app.use('/api/internal', createInternalRouter(market)) // POST sync (secret required)
  app.use('/api', createPublicMarketRouter(market)) // GET news + diesel (read-only)

  app.use('/api', notFound)

  // Production: serve the prerendered site from this server (SERVE_FRONTEND=1), with search-engine-friendly URLs.
  if (frontendDist || process.env.SERVE_FRONTEND) {
    app.use(compression()) // gzip/deflate for HTML, JS, CSS and JSON: the site is ~4x smaller on the wire
    app.use(createFrontendHandler(frontendDist || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../frontend/dist')))
  }

  app.use(notFound)
  app.use(errorHandler)
  return app
}
