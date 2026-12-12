import { createApp } from './app.js'

const port = Number(process.env.PORT || 3001)

// `npm run prod` passes --serve-frontend (works on Windows, unlike inline VAR=1 env syntax).
if (process.argv.includes('--serve-frontend')) process.env.SERVE_FRONTEND = '1'

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('WARNING: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set. Form submissions will be rejected (503) until they are.')
}

createApp().listen(port, () => {
  console.log(`FiveWheels API listening on http://localhost:${port}`)
  if (process.env.SERVE_FRONTEND) console.log(`Website (built frontend) served at http://localhost:${port}`)
})
