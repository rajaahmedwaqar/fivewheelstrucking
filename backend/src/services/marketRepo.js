import { getSupabase } from './supabase.js'
import { HttpError } from '../lib/HttpError.js'

// All database access for news / diesel / sync log lives here, so the sync logic can be tested with a fake repo.
function db() {
  const client = getSupabase()
  if (!client) throw new HttpError(503, 'Service is not configured.', { log: 'Supabase is not configured.' })
  return client
}
const check = ({ data, error }, what) => {
  if (error) throw new Error(`${what} failed: ${error.code ?? ''} ${error.message}`)
  return data
}

export const marketRepo = {
  // ---- news
  // Duplicates (same normalized article_url) are ignored by the database; only genuinely new rows come back.
  async insertNews(rows) {
    if (!rows.length) return 0
    const data = check(await db().from('trucking_news').upsert(rows, { onConflict: 'article_url', ignoreDuplicates: true }).select('id'), 'Saving news')
    return data.length
  },
  async archiveNewsOlderThan(cutoffIso) {
    const data = check(await db().from('trucking_news').update({ is_active: false }).eq('is_active', true).lt('published_at', cutoffIso).select('id'), 'Archiving news')
    return data.length
  },
  async listNews(limit) {
    return check(
      await db().from('trucking_news')
        .select('id,title,article_url,description,publisher,published_at,category')
        .eq('is_active', true).order('published_at', { ascending: false }).limit(limit),
      'Reading news',
    )
  },

  // ---- diesel
  async insertDiesel(rows) {
    if (!rows.length) return 0
    const data = check(await db().from('diesel_prices').upsert(rows, { onConflict: 'series_id,observation_date', ignoreDuplicates: true }).select('id'), 'Saving diesel prices')
    return data.length
  },
  async latestDiesel(seriesId, n = 2) {
    return check(
      await db().from('diesel_prices').select('series_id,geography,price,currency,unit,observation_date,retrieved_at')
        .eq('series_id', seriesId).order('observation_date', { ascending: false }).limit(n),
      'Reading diesel prices',
    )
  },
  async dieselHistory(seriesId, limit) {
    const rows = check(
      await db().from('diesel_prices').select('observation_date,price').eq('series_id', seriesId).order('observation_date', { ascending: false }).limit(limit),
      'Reading diesel history',
    )
    return rows.reverse()
  },

  // ---- sync log
  async logRun(run) {
    check(await db().from('sync_runs').insert(run), 'Logging sync run')
  },
  async lastSuccess(source) {
    const rows = check(await db().from('sync_runs').select('finished_at').eq('source', source).in('status', ['success', 'partial']).order('finished_at', { ascending: false }).limit(1), 'Reading sync log')
    return rows[0]?.finished_at ?? null
  },
}
