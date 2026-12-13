// Every public page that is prerendered to static HTML and listed in sitemap.xml (pages that set noindex are
// prerendered but left out of the sitemap). Keep in sync with <AppRoutes /> in App.jsx.
// `priority` is only a hint to crawlers about relative importance within this site.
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
  { path: '/blog/how-to-read-a-rate-confirmation', priority: 0.5 },
  { path: '/driver-stories', priority: 0.4 },
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
]
