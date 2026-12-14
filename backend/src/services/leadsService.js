import { getSupabase } from './supabase.js'
import { HttpError } from '../lib/HttpError.js'

// Saves one validated lead. Throws if it was NOT stored, so callers can never report a false success.
export async function saveLead(lead) {
  const db = getSupabase()
  if (!db) throw new HttpError(503, 'Submissions are temporarily unavailable.', { log: 'Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).' })

  const { data, error } = await db.from('carrier_leads').insert(lead).select('id, created_at').single()
  if (error) throw new HttpError(500, 'Could not save your details.', { log: `Supabase insert failed: ${error.code ?? ''} ${error.message}` })
  return data
}
