import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { preloadPage } from './pages.js'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production pages arrive prerendered (see scripts/prerender.mjs): attach to the existing HTML instead of redrawing it.
// The current page's code is fetched first (the prerender already asked the browser to start downloading it), so
// hydration renders exactly the same page. In `npm run dev` the root is empty and the app renders normally.
if (root.hasChildNodes()) preloadPage(window.location.pathname).catch(() => {}).finally(() => hydrateRoot(root, app))
else createRoot(root).render(app)

// Keep page-to-page navigation fast: fetch a page's code as soon as a link to it is pointed at, touched or focused
// (usually 100+ ms before the click lands). Nothing extra is downloaded or run while the first page is loading.
const linkTarget = (e) => {
  const a = e.target.closest?.('a[href^="/"]')
  if (a) preloadPage(new URL(a.href).pathname).catch(() => {})
}
document.addEventListener('pointerover', linkTarget, { passive: true })
document.addEventListener('touchstart', linkTarget, { passive: true })
document.addEventListener('focusin', linkTarget)
