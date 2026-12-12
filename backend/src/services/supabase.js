import { createClient } from '@supabase/supabase-js'

// The service-role key bypasses row-level security. It lives only in backend/.env and is never sent to the browser.
let client = null

export function getSupabase() {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  client ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
  return client
}
