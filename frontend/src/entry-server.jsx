/* oxlint-disable react/only-export-components -- build-time server entry, never hot-reloaded */
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App.jsx'
import { HeadContext } from './seo/HeadContext.js'

// Build-time only (see scripts/prerender.mjs). Renders one URL to an HTML string plus the metadata its <Page> declared.
export function render(url) {
  let meta = null
  const head = { set: (m) => { meta = m } }
  const html = renderToString(
    <HeadContext.Provider value={head}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HeadContext.Provider>,
  )
  return { html, meta }
}

// The prerender loads every page's code first, so renderToString always produces the full page (never a fallback).
// pageFor(path).file is the page's source file, used to tell the browser which code file to start downloading early.
export { preloadAllPages, pageFor } from './pages.js'

// Re-exported so the Node build script gets them from the bundle, where VITE_SITE_URL has been substituted.
export { headHtml } from './seo/head.js'
export { SITE_URL, SITE_URL_IS_PLACEHOLDER, SITE } from './seo/site.js'
export { ROUTES } from './seo/routes.js'
export { ARTICLES } from './data/articles.js'
