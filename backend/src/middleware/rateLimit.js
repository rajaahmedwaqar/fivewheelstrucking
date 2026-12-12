import { rateLimit } from 'express-rate-limit'

// Public forms: a few submissions per visitor is plenty; this blunts scripted floods.
export const leadsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.LEADS_RATE_LIMIT || 8),
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (req, res) => res.status(429).json({ error: 'Too many submissions. Please try again later.' }),
})
