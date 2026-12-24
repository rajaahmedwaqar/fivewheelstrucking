// Emails the business when a new lead has been saved. Uses Resend's HTTP API through Node's built-in fetch
// (no extra dependency). Configured by environment variables; when they are missing it does nothing.
//
//   RESEND_API_KEY          API key from resend.com (secret, backend only)
//   LEAD_NOTIFY_TO          where notifications go; comma-separate several addresses
//   LEAD_NOTIFY_FROM        sender, on a domain verified in Resend, e.g. "FiveWheels Website <leads@yourdomain.com>"
//   LEAD_NOTIFY_TIMEZONE    optional IANA zone for the time shown in the email (default UTC), e.g. America/Chicago

import crypto from 'node:crypto'

const RESEND_URL = 'https://api.resend.com/emails'
const ATTEMPT_TIMEOUT_MS = 8000
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000

export function notifyConfig(env = process.env) {
  const apiKey = env.RESEND_API_KEY?.trim()
  const to = (env.LEAD_NOTIFY_TO || '').split(',').map((s) => s.trim()).filter(Boolean)
  const from = env.LEAD_NOTIFY_FROM?.trim()
  return { configured: Boolean(apiKey && to.length && from), apiKey, to, from, timeZone: env.LEAD_NOTIFY_TIMEZONE?.trim() || 'UTC' }
}

// Same person sending the same details twice (double click, retry, back button) gets one email, not two.
// The fingerprint is a SHA-256 hash, so the visitor's details are never held in this map or sent anywhere as a key.
const recent = new Map() // fingerprint -> time the notification was claimed
const fingerprint = (l) => crypto.createHash('sha256')
  .update([l.phone.replace(/\D/g, ''), l.name.toLowerCase(), l.equipment, l.trucks, l.mc_dot ?? '', l.lanes ?? '', l.message ?? ''].join('|'))
  .digest('hex')
function claim(key, now) {
  for (const [k, t] of recent) if (now - t > DUPLICATE_WINDOW_MS) recent.delete(k)
  if (recent.has(key)) return false
  recent.set(key, now)
  return true
}
export function _resetDuplicateWindow() { recent.clear() } // tests only

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export function buildEmail(lead, { id, createdAt, timeZone = 'UTC' } = {}) {
  const when = new Date(createdAt || Date.now())
  let time
  try { time = when.toLocaleString('en-US', { timeZone, month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }) }
  catch { time = when.toISOString() } // unknown zone name: fall back to UTC ISO time
  const tel = 'tel:+' + (lead.phone.replace(/\D/g, '').length === 10 ? '1' : '') + lead.phone.replace(/\D/g, '')
  const rows = [
    ['Name', lead.name],
    ['Phone', lead.phone],
    ['MC / DOT', lead.mc_dot || 'Not given (may be a new authority)'],
    ['Equipment', lead.equipment],
    ['Trucks', String(lead.trucks)],
    ['Preferred lanes', lead.lanes || 'Not given'],
    ['Message', lead.message || 'None'],
    ['Submitted', time],
    ['Form', lead.source === 'home' ? 'Home page' : 'Contact page'],
    ['Lead ID', id || 'n/a'],
  ]
  const subject = `New lead: ${lead.name}, ${lead.equipment}, ${lead.trucks} truck${lead.trucks === 1 ? '' : 's'}`
  const text = `A new carrier submitted the FiveWheels website form. Call them back at ${lead.phone}.\n\n`
    + rows.map(([k, v]) => `${k}: ${v}`).join('\n')
    + '\n\nThe lead is saved in Supabase (table carrier_leads).'
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#0B1117;max-width:560px">
<p style="margin:0 0 12px">A new carrier submitted the FiveWheels website form.</p>
<p style="margin:0 0 16px"><a href="${esc(tel)}" style="display:inline-block;background:#FFB81C;color:#0B1117;font-weight:bold;padding:10px 16px;text-decoration:none;border-radius:6px">Call ${esc(lead.name)}: ${esc(lead.phone)}</a></p>
<table cellpadding="6" style="border-collapse:collapse;width:100%">
${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #ddd;font-weight:bold;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`).join('\n')}
</table>
<p style="margin:16px 0 0;color:#555;font-size:13px">The lead is saved in Supabase (table carrier_leads).</p>
</div>`
  return { subject, text, html }
}

async function send(cfg, email, idempotencyKey, fetchImpl) {
  const res = await fetchImpl(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfg.apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
    body: JSON.stringify({ from: cfg.from, to: cfg.to, subject: email.subject, text: email.text, html: email.html }),
    signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
  })
  if (res.ok) return
  const body = await res.text().catch(() => '')
  const err = new Error(`Resend responded ${res.status}: ${body.slice(0, 300)}`)
  err.retryable = res.status === 429 || res.status >= 500
  throw err
}

// Never throws. Returns { sent, reason? } and logs failures (with the lead id, not the lead's details).
export async function notifyNewLead(lead, { id, createdAt } = {}, { env = process.env, fetchImpl = fetch, retryDelayMs = 1500 } = {}) {
  const cfg = notifyConfig(env)
  if (!cfg.configured) return { sent: false, reason: 'not-configured' }

  const key = fingerprint(lead)
  if (!claim(key, Date.now())) return { sent: false, reason: 'duplicate' }

  const email = buildEmail(lead, { id, createdAt, timeZone: cfg.timeZone })
  // The same key on the retry means Resend delivers at most one email even if the first attempt actually went through.
  const idempotencyKey = `lead-${id || key}`
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await send(cfg, email, idempotencyKey, fetchImpl)
      return { sent: true }
    } catch (err) {
      const retryable = err.retryable !== false // network errors and timeouts have no flag: retry those too
      if (attempt === 1 && retryable) { await new Promise((r) => setTimeout(r, retryDelayMs)); continue }
      recent.delete(key) // let a later genuine resubmission try again
      console.error(`[lead notification] email for lead ${id || '(no id)'} failed: ${err.message}`)
      return { sent: false, reason: 'failed' }
    }
  }
}
