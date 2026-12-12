import { Router } from 'express'
import { readLimiter, syncLimiter } from '../middleware/rateLimit.js'
import { requireSyncSecret } from '../middleware/requireSyncSecret.js'

// Public, read-only. Visitors can never write anything through these.
export function createPublicMarketRouter(c) {
  const r = Router()
  r.use(readLimiter)
  r.get('/news', c.news)
  r.get('/diesel-prices/latest', c.dieselLatest)
  r.get('/diesel-prices/history', c.dieselHistory)
  return r
}

// Internal: protected by the sync secret. Kept separate from the public router on purpose.
export function createInternalRouter(c) {
  const r = Router()
  r.post('/sync-market-data', syncLimiter, requireSyncSecret, c.sync)
  return r
}
