import { HttpError } from '../lib/HttpError.js'

export function notFound(req, res) {
  res.status(404).json({ error: 'Not found.' })
}

// Single place where every error becomes a JSON response. Internal details go to the log, never to the client.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err)

  if (err instanceof HttpError) {
    if (err.status >= 500) console.error(`[${req.method} ${req.originalUrl}] ${err.log || err.message}`)
    return res.status(err.status).json({ error: err.message, ...(err.fields && { fields: err.fields }) })
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' })
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request too large.' })

  console.error(`[${req.method} ${req.originalUrl}]`, err)
  res.status(500).json({ error: 'Something went wrong.' })
}
