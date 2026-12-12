import { createApp } from './app.js'

const port = Number(process.env.PORT || 3001)

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('WARNING: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set. Form submissions will be rejected (503) until they are.')
}

createApp().listen(port, () => console.log(`FiveWheels API listening on http://localhost:${port}`))
