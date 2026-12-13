# FiveWheels: SEO and GEO guide

What was done, why, how to verify it, and what you still need to do yourself.
Verified on 2026-12-13 against a local production build. Anything that depends on Google, Bing or an AI product
actually crawling the live site cannot be measured until the site is public (see "After launch").

## 1. How the site is built for search

| Topic | What it does now |
|---|---|
| Rendering | Every public page is **prerendered to static HTML at build time** (`frontend/scripts/prerender.mjs`). Crawlers get the full text, title, description, canonical, Open Graph and structured data without running JavaScript. React then hydrates the page in the browser, so the app behaves as before. |
| Metadata | Each page declares its own title and description in its `<Page>` tag. The build **fails** on a missing/duplicate title or description, a title over 70 characters, a description outside 70-160 characters, or a page without exactly one `<h1>`. |
| Canonicals / URLs | One URL per page, no trailing slash. `/about/`, `/about.html` and `/index.html` return **301** to the clean URL. The old `/blog-post-sample` returns 301 to `/blog/how-to-read-a-rate-confirmation`. |
| 404 | Unknown addresses return the 404 page with a **real 404 status** and `noindex` (before, every unknown URL showed the home page with status 200). |
| Sitemap / robots | `sitemap.xml` is generated from the page list and lists indexable pages only. `robots.txt` allows everything except `/api/`, and names the sitemap. The API also sends `X-Robots-Tag: noindex`. |
| Structured data | Organization + WebSite (home), Service (services), Article (guide and blog post), FAQPage (FAQ, matches the visible answers), BreadcrumbList (every inner page). No LocalBusiness, address, phone, email, ratings or reviews. |
| AI discoverability | No AI crawler is blocked (GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot etc. are all allowed by `robots.txt`). `llms.txt` gives a short factual summary. It is a convention only: it does not guarantee indexing or citations. |
| Performance | Fonts are self-hosted (no render-blocking request to Google), the hero poster is WebP with a phone-sized version and is preloaded on phones, the header logo is 17 KB instead of 79 KB, Express serves gzip. |

Where things live:

- Per-page metadata: the `<Page ...>` tag at the top of each file in `frontend/src/pages/`.
- Site facts for structured data: `frontend/src/seo/site.js` (add the phone, email, address and social profiles here **only once verified**).
- Schema builders: `frontend/src/seo/schema.js`. Page list for prerender and sitemap: `frontend/src/seo/routes.js`.
- URL redirects and 404 in production: `backend/src/middleware/frontend.js` (tested in `backend/test/frontend.test.js`); for a static host `frontend/vercel.json`.

### Adding a page

1. Create `frontend/src/pages/MyPage.jsx` with a `<Page title description crumbs>` wrapper and one `<h1>`.
2. Add the route in `App.jsx` and the path in `src/seo/routes.js`.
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

1. Replace the blog stubs with real articles. The blog index lists five articles but only "How to read a rate confirmation" exists; the rest link to nowhere. Detention pay, spot vs contract freight, a new-authority checklist and broker vetting are the strongest topics.
2. A dedicated page for **new authorities**, if FiveWheels really onboards them (the site says it does): a clear, honest "what to expect in your first 30 days".
3. Only if you have real expertise: one page per equipment type (reefer, flatbed...). Do not create these as thin copies.

If you cite industry statistics later, link the original source (for example FMCSA or BTS) and show the publication date.

## 4. Local and business SEO

- The site shows a **placeholder** address (123 Freight Way, City, ST 00000), phone (800) 555-0100 and email on `.example`. Those are NOT in any structured data, and must not be until confirmed.
- FiveWheels serves carriers across the lower 48, so it is a remote service business. **No city/state landing pages were created.** Add one only if you genuinely serve and can say something specific about that place.
- **Google Business Profile**: eligible only if there is a real, verifiable business location or a real service-area business (you must be able to verify by video/postcard/phone). Do not create one with a made-up address.
- Keep name, address and phone identical everywhere once confirmed (site, Google Business Profile, directories).

## 5. GEO (generative-engine) notes

- Consistent entity: "FiveWheels Trucking", "truck dispatch service", "owner-operators, small fleets and new authorities", "load search and booking, rate negotiation, broker vetting, paperwork and invoicing".
- Explicit identity sentence repeated in the guide, FAQ, `llms.txt` and the Organization schema: FiveWheels is a dispatch service, **not a motor carrier or a freight broker**, and does not haul freight.
- Answer-first sections with question headings on `/truck-dispatch-guide` and `/faq`; comparison table for dispatch vs broker.
- Nothing here guarantees that ChatGPT, Perplexity, Google AI Overviews or others will mention FiveWheels. Third-party mentions (directories, trucking forums, press) matter as much as on-site content; that work is outside the website.

## 6. Before launch: blockers found in the existing content

These are placeholders from the original design. They are visible to search engines and visitors, so they should be fixed or removed before launch:

1. **Home page and Driver Stories**: six video cards with `PLACEHOLDER_VIDEO_ID` and example "driver" stories, plus "Spotify player goes here / Apple Podcasts player goes here" blocks. `/driver-stories` is set to `noindex` and left out of the sitemap until real videos exist (remove `noindex` in `DriverStories.jsx` then). The same section still sits on the indexable home page.
2. **Contact page**: shows the text "PLACEHOLDER contact details. Replace with client data."
3. **Privacy page**: contains "123 Freight Way ... [placeholder address]".
4. **Contact details** (`frontend/src/lib/contact.js`): fake phone, address, email.
5. **Footer social icons** link to `#` (dead links).
6. **Blog index**: four of five article cards link to nowhere.
7. **Hero video** is 2.7 MB (WebM) / 2.5 MB (MP4); it loads after the page is interactive and is skipped on phones, but a shorter or lower-bitrate version would help slow connections.

## 7. Launch checklist (what you must do)

1. Choose the final domain, then build with it: set `VITE_SITE_URL=https://your-domain` (see `frontend/.env.example`). Until then the build uses a placeholder and prints a warning. Canonicals, sitemap, robots, Open Graph and schema all use this value.
2. Fix the blockers in section 6; fill the verified phone/email/address in `frontend/src/seo/site.js` and `frontend/src/lib/contact.js`.
3. Deploy the frontend (a static host such as Vercel uses `vercel.json`; or `npm run prod` behind a proxy that compresses and sets HTTPS). Redirect `http` to `https` and pick one of `www` / non-`www` at the host.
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
VITE_SITE_URL=https://your-domain npm run build     # runs the built-in SEO checks, writes dist/
cd ../backend && npm test                           # URL rules: 301s, 404, noindex, caching (36 tests)
```
