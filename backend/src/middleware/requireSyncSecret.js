import crypto from 'node:crypto'

// Guards the internal sync endpoint. The secret exists only in the backend environment and in GitHub Actions secrets.
// The comparison is constant-time and the secret is never logged or echoed.
const digest = (s) => crypto.createHash('sha256').update(String(s)).digest()

export function requireSyncSecret(req, res, next) {
  const secret = process.env.SYNC_SECRET
  if (!secret || secret.length < 32) {
    // Fail closed: with no (or a weak) secret configured, the endpoint does not exist for anyone.
    return res.status(503).json({ error: 'Synchronization is not configured.' })
  }
  const header = req.get('authorization') || ''
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : ''
  if (!token || !crypto.timingSafeEqual(digest(token), digest(secret))) {
    return res.status(401).json({ error: 'Unauthorized.' })
  }
  next()
}
