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
3. **Install** - from the project root: `npm run install:all` (installs root, frontend and backend).

## Run locally (from the project root)

```
npm run dev     # API on http://localhost:3001 + site on http://localhost:5173 (hot reload; open :5173)
npm run prod    # builds the frontend, then serves site + API together on http://localhost:3001
```

Also: `npm test` (backend tests), `npm run lint`, `npm run build`. Stop either server with Ctrl+C.

## Production hosting

Build the frontend with your real address (`VITE_SITE_URL=https://your-domain npm run build`; see **SEO.md**), then start the backend with `npm run start:prod --prefix backend`
(or set `SERVE_FRONTEND=1` and `npm start` there): one server for the site and the API on `PORT` (default 3001).

Set `FRONTEND_ORIGIN` (CORS) to your site's origin if the frontend is hosted separately, and build the frontend with `VITE_API_URL` pointing at the API.
Set `TRUST_PROXY=1` when running behind a reverse proxy so rate limiting sees real visitor IPs.

## Pages, code loading and caching

- Pages and their addresses are listed in `frontend/src/pages.js` (and in `frontend/src/seo/routes.js` for the prerender
  and sitemap). Each page's code is a separate file: a visitor downloads only the page they open. Another page's code is fetched the moment a
  link to it is hovered, touched or focused, so moving between pages stays fast without loading every page up front.
- Caching: hashed JS/CSS and fonts are cached for a year; other files in `frontend/public/assets/` (images, video) for
  30 days. **When you replace an image or the video, give the new file a new name** (and update the reference), or
  returning visitors may see the old one for up to 30 days.
- The home video is `public/assets/hero-1080.mp4` (H.264, no sound, desktop and tablet only; phones show the poster).

## SEO and AI search

Every public page is prerendered to static HTML at build time, with unique titles/descriptions, canonical URLs, Open Graph tags, JSON-LD, `sitemap.xml`, `robots.txt` and `llms.txt`.
Production URLs are clean (301 from `/about/`, `/about.html`; real 404 page). **Read SEO.md** for the keyword strategy, the placeholders that must be
fixed before launch, and the Search Console / Bing / analytics steps you need to do yourself.

## Forms

Both forms (home: "Request My Load List", contact: "Send My Details") post to `POST /api/leads` and are stored in `carrier_leads`
(`source` = `home` | `contact`). The server validates independently of the browser, discards honeypot hits, rate-limits
(8 per IP per 15 min by default) and never reports success unless the row was stored.

### New-lead email notifications

After a lead is saved, the backend emails the business through [Resend](https://resend.com) (HTTP API, no extra package;
code in `backend/src/services/notifyService.js`). Invalid and spam-trap submissions never send email. The visitor gets
their success response before the email is sent, so an email problem can never turn a saved lead into a failed form;
failures are retried once and then logged as `[lead notification] email for lead <id> failed: ...` (lead id only, no
personal details). The same details submitted again within 10 minutes (double click, retry) produce one email; the
duplicate row is still stored, as before.

Setup:
1. Create a free account at resend.com.
2. **Domains -> Add domain**: add the domain you send from (e.g. `yourdomain.com`). Resend shows DNS records (SPF/DKIM TXT
   and MX); add them in your DNS host (GoDaddy: My Products -> your domain -> DNS -> Add record) and wait for "Verified".
3. **API Keys -> Create API key** with "Sending access". Copy it once; it starts with `re_`.
4. Set these in `backend/.env` locally and in your host's environment settings in production:

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | the `re_...` key (secret, backend only) |
| `LEAD_NOTIFY_TO` | the inbox that should receive leads; comma-separate several |
| `LEAD_NOTIFY_FROM` | a sender on the verified domain, e.g. `FiveWheels Website <leads@yourdomain.com>` (the mailbox does not need to exist) |
| `LEAD_NOTIFY_TIMEZONE` | optional, time zone for the time shown in the email, e.g. `America/Chicago` (default UTC) |

If any of the first three is missing, leads are still saved and the server prints a warning at startup that no
notifications will be sent. To test: restart the backend, submit the form on the site, then check the inbox (and spam
folder), the `carrier_leads` table in Supabase, and Resend -> Emails for the delivery status.

### Customer data: where it is and how to delete it

| Data | Where it goes |
|---|---|
| Name, phone, equipment, trucks (required); MC/DOT, lanes, message (optional) | `carrier_leads` table in Supabase |
| The same details | The lead notification email (Resend -> the `LEAD_NOTIFY_TO` inbox), only if notifications are configured |
| Visitor IP address | In server memory for up to 15 minutes (form rate limit), never stored; the host's web server logs |

Who can read leads: people with access to the Supabase project (dashboard), and whoever receives the notification email.
The website and its API cannot read leads back: there is no read endpoint, and the backend's key can only insert and
read (no update or delete). The public Supabase roles (`anon`, `authenticated`) have no access (RLS on, no policies).

**Deleting a person's data** (for example when they ask): in Supabase, open **Table Editor -> carrier_leads**, find
the rows by name or phone, select them and delete; or in **SQL Editor**:

```sql
select id, created_at, name, phone from public.carrier_leads where phone like '%5550100%';  -- find (use their digits)
delete from public.carrier_leads where id = '<the id>';                                       -- delete one row
```

Also delete the notification email from the inbox, and the email from Resend's log if you need it removed there.

**Retention:** no retention period is set yet; the business must decide one. To apply it later, for example:
`delete from public.carrier_leads where created_at < now() - interval '<period>';`

## Live news ticker + diesel price box (home page)

Both are filled automatically from the database; nothing on the site is hard-coded sample data.

- **News** - FreightWaves RSS (`https://www.freightwaves.com/feed`), synced daily. Only metadata is stored (title, link, a
  short excerpt, real publication date); never the article text, and images are not imported. Articles are scored for
  relevance to carriers/owner-operators (ocean, air, rail, parcel, sponsored items are dropped). The ticker shows one short
  headline per item (no images, no dates); each links to the original article.
- **Diesel** - U.S. EIA weekly *retail on-highway* diesel (series `EMD_EPD2D_PTE_NUS_DPG`, USD/gallon) plus five regional
  averages, read from EIA's official history pages. History is kept forever (rows are never updated or deleted); the box shows
  the price with its real observation date, the previous week and the change, and flags it as awaiting the next release
  if it is more than 10 days old.
- **Tables** - `backend/supabase/market_data.sql` (`trucking_news`, `diesel_prices`, `sync_runs`). Run it after `schema.sql`.
- **API** - public: `GET /api/news`, `GET /api/diesel-prices/latest`, `GET /api/diesel-prices/history`.
  Internal: `POST /api/internal/sync-market-data` (header `Authorization: Bearer <SYNC_SECRET>`; optional body `{"only":"news"|"diesel"}`).
- **Schedule** - `.github/workflows/sync-market-data.yml` calls that endpoint every day at 17:30 UTC (news refreshes daily;
  the diesel check finds a new EIA week shortly after its Tuesday ~10:00 ET release, and is a no-op on other days); it can
  also be run by hand (Actions -> Run workflow).
  Set these in GitHub -> Settings -> Secrets and variables -> Actions: `SYNC_API_URL` (backend base URL) and `SYNC_SECRET`
  (same value as the backend's `SYNC_SECRET`).
- If a source is down, the previous data keeps being served; a failed run is logged in `sync_runs` and turns the workflow red.

## Tests

`cd backend && npm test` - validation, honeypot, error handling, and the production URL rules (301s, 404, noindex, caching); no database needed.

## Placeholders to replace (from the original design)

Phone, email, address, hours (`frontend/src/lib/contact.js`, plus a few hard-coded copies in page content), social links,
video embed URLs (`openVideo(...)` calls in `Home.jsx` / `DriverStories.jsx`), pricing numbers, legal pages, blog posts.
