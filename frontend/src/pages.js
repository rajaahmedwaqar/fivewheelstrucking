import { lazyPage } from './lib/lazyPage.js'
import { DRIVER_STORIES_LIVE, TERMS_LIVE } from './lib/features.js'

// Every page and its address. Each page is a separate file in the build, loaded on demand (see lib/lazyPage.js).
// The prerender (src/seo/routes.js lists what gets written) and the browser both use this table. Add a page here
// and in src/seo/routes.js.
const files = import.meta.glob('./pages/**/*.jsx')
const page = (file) => ({ file: file.replace(/^\.\//, 'src/'), Page: lazyPage(files[file]) })

export const PAGES = [
  ['/', './pages/Home.jsx'],
  ['/services', './pages/Services.jsx'],
  ['/pricing', './pages/Pricing.jsx'],
  ['/how-it-works', './pages/HowItWorks.jsx'],
  ['/truck-dispatch-guide', './pages/TruckDispatchGuide.jsx'],
  ['/areas-we-serve', './pages/AreasWeServe.jsx'],
  ['/faq', './pages/Faq.jsx'],
  ['/about', './pages/About.jsx'],
  ['/contact', './pages/Contact.jsx'],
  ['/blog', './pages/Blog.jsx'],
  ['/blog/how-to-read-a-rate-confirmation', './pages/BlogRateConfirmation.jsx'],
  ['/blog/detention-pay-what-to-log', './pages/articles/DetentionPay.jsx'],
  ['/blog/spot-rates-vs-contract-freight', './pages/articles/SpotVsContract.jsx'],
  ['/blog/new-authority-checklist', './pages/articles/NewAuthorityChecklist.jsx'],
  ['/blog/five-signs-a-broker-is-a-bad-bet', './pages/articles/BrokerRedFlags.jsx'],
  ['/blog/winter-lanes-planning-loads', './pages/articles/WinterLanes.jsx'],
  ...(DRIVER_STORIES_LIVE ? [['/driver-stories', './pages/DriverStories.jsx']] : []),
  ['/privacy', './pages/Privacy.jsx'],
  ...(TERMS_LIVE ? [['/terms', './pages/Terms.jsx']] : []),
].map(([path, file]) => ({ path, ...page(file) }))

export const NOT_FOUND = page('./pages/NotFound.jsx')

const byPath = new Map(PAGES.map((p) => [p.path, p]))
export const pageFor = (pathname) => byPath.get(pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname) || NOT_FOUND

// Download one page's code (before hydrating, or when a link is about to be followed).
export const preloadPage = (pathname) => pageFor(pathname).Page.preload()
// Download all pages' code. Used by the prerender only: in the browser, loading every page at once measurably slowed
// phones (more main-thread work right after load), so main.jsx fetches a page only when a link to it is approached.
export const preloadAllPages = () => Promise.all([...PAGES, NOT_FOUND].map((p) => p.Page.preload()))
