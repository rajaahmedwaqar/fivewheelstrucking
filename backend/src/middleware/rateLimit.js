import { rateLimit } from 'express-rate-limit'

const tooMany = (message) => (req, res) => res.status(429).json({ error: message })

// Public forms: a few submissions per visitor is plenty; this blunts scripted floods.
export const leadsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.LEADS_RATE_LIMIT || 8),
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: tooMany('Too many submissions. Please try again later.'),
})

// Public read endpoints (news ticker, diesel box): generous, but not unlimited.
export const readLimiter = rateLimit({
  windowMs: 60 * 1000, limit: 120, standardHeaders: 'draft-7', legacyHeaders: false, handler: tooMany('Too many requests.'),
})

// Internal sync: legitimate callers need a handful of requests; this blunts secret guessing.
export const syncLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false, handler: tooMany('Too many requests.'),
})
