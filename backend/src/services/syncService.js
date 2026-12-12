import { marketRepo } from './marketRepo.js'
import { syncNews } from './newsService.js'
import { syncDiesel } from './dieselService.js'

let running = false // one sync at a time per server process (the database also ignores duplicate rows)

export const isSyncRunning = () => running

// Runs news and diesel independently: one failing never blocks or erases the other.
export async function runMarketSync({ only, repo = marketRepo, jobs = { news: syncNews, diesel: syncDiesel } } = {}) {
  if (running) return { busy: true }
  running = true
  try {
    const names = only ? [only] : ['news', 'diesel']
    const results = {}
    await Promise.all(names.map(async (name) => {
      const started = new Date()
      try {
        const r = await jobs[name]()
        const { status = 'success', ...rest } = r
        results[name] = { ok: true, status, ...rest, ms: Date.now() - started.getTime() }
        await log(repo, { source: name, status, added: r.added ?? 0, message: summarize(rest), started_at: started.toISOString() })
      } catch (err) {
        results[name] = { ok: false, error: err.message, ms: Date.now() - started.getTime() }
        console.error(`[sync:${name}] ${err.message}`)
        await log(repo, { source: name, status: 'error', added: 0, message: err.message, started_at: started.toISOString() })
      }
    }))
    return { busy: false, ok: names.every((n) => results[n].ok), results }
  } finally {
    running = false
  }
}

const summarize = (r) => JSON.stringify(r).slice(0, 900)

// Logging must never turn a successful sync into a failure.
async function log(repo, run) {
  try { await repo.logRun(run) } catch (err) { console.error(`[sync] could not write sync log: ${err.message}`) }
}
