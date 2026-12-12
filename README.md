# FiveWheels

Trucking dispatch website: React (Vite) + Tailwind frontend, Express backend, Supabase (PostgreSQL) for stored form submissions.
The visual design comes from `fivewheels-sitedesign.zip` and is preserved unchanged (its stylesheet is used as is).

```
frontend/   React + Vite + Tailwind. pages/ (one per original HTML page), components/, forms/, hooks/, lib/
backend/    Express API. routes/ controllers/ services/ middleware/, supabase/schema.sql, test/
```

## Setup

Requires Node 22+ (developed on Node 24).

1. **Database** - in the Supabase SQL Editor, run `backend/supabase/schema.sql` (creates `carrier_leads`, locks it down with RLS, grants the backend role).
2. **Backend env** - `cp backend/.env.example backend/.env`, then set:
   - `SUPABASE_URL` - Project Settings -> API
   - `SUPABASE_SERVICE_ROLE_KEY` - the **secret** key (`sb_secret_...` or legacy `service_role`). Never the publishable/anon key, never in frontend code, never committed.
3. **Install** - `npm install` in both `frontend/` and `backend/`.

## Develop

```
cd backend  && npm run dev     # API on http://localhost:3001
cd frontend && npm run dev     # site on http://localhost:5173 (proxies /api to the backend)
```

## Production

```
cd frontend && npm run build
cd backend  && SERVE_FRONTEND=1 npm start    # one server: site + API on PORT (default 3001)
```

Set `FRONTEND_ORIGIN` (CORS) to your site's origin if the frontend is hosted separately, and build the frontend with `VITE_API_URL` pointing at the API.
Set `TRUST_PROXY=1` when running behind a reverse proxy so rate limiting sees real visitor IPs.

## Forms

Both forms (home: "Request My Load List", contact: "Send My Details") post to `POST /api/leads` and are stored in `carrier_leads`
(`source` = `home` | `contact`). The server validates independently of the browser, discards honeypot hits, rate-limits
(8 per IP per 15 min by default) and never reports success unless the row was stored.

## Tests

`cd backend && npm test` - validation, honeypot, error handling (no database needed).

## Placeholders to replace (from the original design)

Phone, email, address, hours (`frontend/src/lib/contact.js`, plus a few hard-coded copies in page content), social links,
video embed URLs (`openVideo(...)` calls in `Home.jsx` / `DriverStories.jsx`), pricing numbers, legal pages, blog posts.
