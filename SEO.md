# FiveWheels: SEO and GEO guide

What was done, why, how to verify it, and what you still need to do yourself.
Verified on 2026-12-24 against a local production build. Anything that depends on Google, Bing or an AI product
actually crawling the live site cannot be measured until the site is public (see "After launch").

## 1. How the site is built for search

| Topic | What it does now |
|---|---|
| Rendering | Every public page is **prerendered to static HTML at build time** (`frontend/scripts/prerender.mjs`). Crawlers get the full text, title, description, canonical, Open Graph and structured data without running JavaScript. React then hydrates the page in the browser, so the app behaves as before. |
| Metadata | Each page declares its own title and description in its `<Page>` tag. The build **fails** on a missing/duplicate title or description, a title over 70 characters, a description outside 70-160 characters, or a page without exactly one `<h1>`. |
| Domain | `https://fivewheelstrucking.com` (no `www`), set in `frontend/src/seo/site.js`. With `CANONICAL_HOST=fivewheelstrucking.com` on the server, `www.fivewheelstrucking.com` pages 301 to it, so there is one address per page. |
| Canonicals / URLs | One URL per page, no trailing slash. `/about/`, `/about.html` and `/index.html` return **301** to the clean URL. The old `/blog-post-sample` returns 301 to `/blog/how-to-read-a-rate-confirmation`. |
| 404 | Unknown addresses return the 404 page with a **real 404 status** and `noindex` (before, every unknown URL showed the home page with status 200). |
| Sitemap / robots | `sitemap.xml` is generated from the page list and lists indexable pages only (articles include their publication date as `lastmod`). Archived pages (Driver Stories, Terms) answer 404 and are not listed. `robots.txt` allows everything except `/api/`, and names the sitemap. The API also sends `X-Robots-Tag: noindex`. |
| Structured data | Organization + WebSite (home, with the verified phone, email and Brooklyn address), Service (services), Article (guide and every blog article), FAQPage (FAQ, matches the visible answers), BreadcrumbList (every inner page). No ratings or reviews (there are none to show). |
| AI discoverability | No AI crawler is blocked (GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot etc. are all allowed by `robots.txt`). `llms.txt` gives a short factual summary. It is a convention only: it does not guarantee indexing or citations. |
| Performance | Fonts are self-hosted, each page downloads only its own code (another page's code is fetched when a link to it is hovered, touched or focused), the hero poster is WebP in three sizes and preloaded on phones, the logo is WebP, the desktop hero video is a 2 MB H.264 file loaded after the page, Express serves Brotli/gzip and long cache lifetimes. |

Where things live:

- Per-page metadata: the `<Page ...>` tag at the top of each file in `frontend/src/pages/`.
- Site facts for structured data: `frontend/src/seo/site.js` (add the phone, email, address and social profiles here **only once verified**).
- Schema builders: `frontend/src/seo/schema.js`. Page list for prerender and sitemap: `frontend/src/seo/routes.js`.
- URL redirects and 404 in production: `backend/src/middleware/frontend.js` (tested in `backend/test/frontend.test.js`); for a static host `frontend/vercel.json`.

### Adding a page

1. Create `frontend/src/pages/MyPage.jsx` with a `<Page title description crumbs>` wrapper and one `<h1>`.
2. Add its address and file in `src/pages.js` and the path in `src/seo/routes.js`.
3. `npm run build` checks the title, description and heading and adds it to the sitemap.

## 2. Keyword strategy

**No keyword-tool data was available**, so there are no search-volume or difficulty figures here. These are intent-based
choices. Check them in Google Search Console after launch (Performance > Queries) and in a keyword tool before investing in more pages.

| Page | Primary keyword (intent) | Supporting terms | Notes |
|---|---|---|---|
| Home `/` | truck dispatch for owner-operators (commercial) | truck dispatch service, dispatch for small fleets | Brand headline kept; keyword lives in title, description, eyebrow and body. |
| Services `/services` | truck dispatch services (commercial) | load booking, rate negotiation, broker vetting, detention and TONU follow-up | Service schema. |
| Pricing `/pricing` | truck dispatch pricing / dispatch fee percentage (commercial, high intent) | how much does a dispatcher charge, percentage of gross | Answers the cost question directly. |
| How it works `/how-it-works` | how truck dispatch works (informational) | carrier setup, dispatch paperwork, new authority | |
| Guide `/truck-dispatch-guide` (new) | what is truck dispatch (informational) | dispatcher vs freight broker, how to find better-paying loads, how load negotiation works, what to look for in a dispatch service, what a dispatcher needs from a carrier, common dispatching mistakes | Built to be answer-first for AI and featured-snippet extraction. |
| FAQ `/faq` | truck dispatch FAQ (informational) | do I need a contract, new MC dispatch | Added "dispatch service vs freight broker". |
| Areas `/areas-we-serve` | truck dispatch across the lower 48 | regional lanes | No city or state landing pages: see section 4. |
| Contact `/contact` | contact a truck dispatcher (navigational / transactional) | | |

Keep one primary intent per page. Do not add the same keywords to every page.

## 3. Content strategy (small and real)

Done: one answer-first guide covering the questions owners ask. It cites **no statistics**; everything about FiveWheels
matches the rest of the site.

Recommended next, in this order (only when you have real substance for each):

1. Keep the blog growing with real articles (six are live). Add each one to `frontend/src/data/articles.js` and `src/pages.js`; it then appears on the blog, the home page, the sitemap and `llms.txt`.
2. A dedicated page for **new authorities**, if FiveWheels really onboards them (the site says it does): a clear, honest "what to expect in your first 30 days".
3. Only if you have real expertise: one page per equipment type (reefer, flatbed...). Do not create these as thin copies.

If you cite industry statistics later, link the original source (for example FMCSA or BTS) and show the publication date.

## 4. Local and business SEO

- The real business details are on the site and in the Organization schema: FiveWheels Trucking, 1928 Kings Highway, Brooklyn, NY 11229, (929) 408-9954, dispatch@fivewheelstrucking.com. Keep them identical everywhere (site, Google Business Profile, directories).
- FiveWheels serves carriers across the lower 48, so it is a remote service business. **No city/state landing pages were created.** Add one only if you genuinely serve and can say something specific about that place.
- **Google Business Profile**: eligible only if there is a real, verifiable business location or a real service-area business (you must be able to verify by video/postcard/phone). Do not create one with a made-up address.
- Keep name, address and phone identical everywhere once confirmed (site, Google Business Profile, directories).

## 5. GEO (generative-engine) notes

- Consistent entity: "FiveWheels Trucking", "truck dispatch service", "owner-operators, small fleets and new authorities", "load search and booking, rate negotiation, broker vetting, paperwork and invoicing".
- Explicit identity sentence repeated in the guide, FAQ, `llms.txt` and the Organization schema: FiveWheels is a dispatch service, **not a motor carrier or a freight broker**, and does not haul freight.
- Answer-first sections with question headings on `/truck-dispatch-guide` and `/faq`; comparison table for dispatch vs broker.
- Nothing here guarantees that ChatGPT, Perplexity, Google AI Overviews or others will mention FiveWheels. Third-party mentions (directories, trucking forums, press) matter as much as on-site content; that work is outside the website.

## 6. Before launch: remaining placeholders

Fixed since the first audit: placeholder contact details, the placeholder Contact/Privacy text, the blog stubs (six real articles), the oversized hero video, and the placeholder Driver Stories, team and Terms sections (archived, not on the site until real content exists).

Still open:

1. **Footer social icons** link to `#` (dead links). Add the real profile URLs in `frontend/src/components/Footer.jsx` and in `sameAs` in `frontend/src/seo/site.js`, or remove the icons.

## 7. Launch checklist (what you must do)

1. Build normally (`npm run build`): canonicals, sitemap, robots, Open Graph and schema use `https://fivewheelstrucking.com`.
2. On the server set `CANONICAL_HOST=fivewheelstrucking.com` (www 301s to the bare domain) and turn on HTTPS with an HTTP-to-HTTPS redirect (cPanel: AutoSSL + Force HTTPS Redirect).
3. Check after deploying: `https://fivewheelstrucking.com/robots.txt` and `/sitemap.xml` load, `https://www.fivewheelstrucking.com/about` 301s to `https://fivewheelstrucking.com/about`.
4. **Google Search Console**: add the property (Domain property via DNS is best), verify, then submit `https://your-domain/sitemap.xml`. If you prefer the HTML-tag method, set `GOOGLE_SITE_VERIFICATION` at build time (copy the token from Search Console; it is only written to the pages when set).
5. **Bing Webmaster Tools**: add the site (you can import from Search Console), then submit the same sitemap. Bing powers parts of ChatGPT search and others, so this matters. Optional tag method: `BING_SITE_VERIFICATION`.
6. **Analytics** (optional): no tracking script is installed. If you want Google Analytics 4, create the property yourself and tell me the measurement ID; it should be added with a cookie/consent approach appropriate for your visitors.
7. Run the free external checks on the live URLs: Google Rich Results Test and Schema Markup Validator (validator.schema.org) for `/`, `/services`, `/faq`, `/truck-dispatch-guide`; PageSpeed Insights for `/` and `/services`; the Facebook/LinkedIn sharing debuggers for the Open Graph image.
8. Request indexing of the home page and guide in Search Console, then monitor Pages (indexing) and Performance weekly for the first month.

## 8. After launch (cannot be measured before)

Indexing, rankings, impressions, clicks, rich-result eligibility, real-user Core Web Vitals (CrUX) and any AI-search
citations. A 200 response does not mean a page is indexed; check "Pages" in Search Console.

## 9. Re-running the checks

```
cd frontend
npm run build                     # runs the built-in SEO checks, writes dist/
cd ../backend && npm test         # URL rules: 301s, www redirect, 404, noindex, caching
```
