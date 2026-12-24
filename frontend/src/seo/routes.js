// Every public page that is prerendered to static HTML and listed in sitemap.xml (pages that set noindex are
// prerendered but left out of the sitemap). Keep in sync with the page list in src/pages.js.
// `priority` is only a hint to crawlers about relative importance within this site.
import { ARTICLES } from '../data/articles.js'
import { DRIVER_STORIES_LIVE, TERMS_LIVE } from '../lib/features.js'

export const ROUTES = [
  { path: '/', priority: 1.0 },
  { path: '/services', priority: 0.9 },
  { path: '/pricing', priority: 0.9 },
  { path: '/how-it-works', priority: 0.8 },
  { path: '/truck-dispatch-guide', priority: 0.8 },
  { path: '/areas-we-serve', priority: 0.7 },
  { path: '/faq', priority: 0.7 },
  { path: '/about', priority: 0.6 },
  { path: '/contact', priority: 0.7 },
  { path: '/blog', priority: 0.5 },
  ...ARTICLES.map((a) => ({ path: a.path, priority: 0.5 })),
  ...(DRIVER_STORIES_LIVE ? [{ path: '/driver-stories', priority: 0.4 }] : []),
  { path: '/privacy', priority: 0.2 },
  ...(TERMS_LIVE ? [{ path: '/terms', priority: 0.2 }] : []),
]
