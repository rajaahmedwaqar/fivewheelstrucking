import { HttpError } from '../lib/HttpError.js'
import { SERIES } from '../services/diesel/eia.js'

const int = (v, def, min, max) => {
  const n = Number.parseInt(v, 10)
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : def
}

export function createMarketController({ newsService, dieselService, syncService }) {
  return {
    async news(req, res) {
      const articles = await newsService.getNews(int(req.query.limit, 8, 1, 20))
      res.set('Cache-Control', 'public, max-age=300')
      res.json({ articles })
    },

    async dieselLatest(req, res) {
      const latest = await dieselService.getLatestDiesel()
      if (!latest) throw new HttpError(404, 'No diesel price has been published yet.')
      res.set('Cache-Control', 'public, max-age=300')
      res.json(latest)
    },

    async dieselHistory(req, res) {
      const key = String(req.query.geography || 'US').toUpperCase()
      if (!SERIES.some((s) => s.key === key)) throw new HttpError(400, `geography must be one of: ${SERIES.map((s) => s.key).join(', ')}`)
      const history = await dieselService.getDieselHistory(key, int(req.query.weeks, 26, 4, 104))
      res.set('Cache-Control', 'public, max-age=300')
      res.json(history)
    },

    // POST /api/internal/sync-market-data  (Bearer SYNC_SECRET). Body (optional): { "only": "news" | "diesel" }
    async sync(req, res) {
      const only = req.body?.only
      if (only !== undefined && !['news', 'diesel'].includes(only)) throw new HttpError(400, 'only must be "news" or "diesel".')
      const out = await syncService.runMarketSync({ only })
      if (out.busy) throw new HttpError(409, 'A synchronization is already running.')
      // Non-2xx when anything failed, so the scheduled workflow turns red instead of looking fine.
      res.status(out.ok ? 200 : 502).json({ ok: out.ok, results: out.results })
    },
  }
}
