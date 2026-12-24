import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { VideoModalProvider } from './VideoModal.jsx'
import useSiteEffects from '../hooks/useSiteEffects.js'

export default function Layout() {
  const { pathname, hash } = useLocation()
  useSiteEffects(pathname)

  // Each original page was a fresh page load: start at the top, or at the #anchor if there is one.
  // Moving to another page jumps instantly (CSS smooth scrolling would visibly glide up from wherever you were);
  // an anchor on the same page still scrolls smoothly.
  const lastPath = useRef(pathname)
  useEffect(() => {
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    const behavior = samePage ? 'smooth' : 'instant'
    if (!hash) { window.scrollTo({ top: 0, left: 0, behavior }); return }
    const t = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (t) { t.scrollIntoView({ behavior }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }) }
  }, [pathname, hash])

  return (
    <VideoModalProvider>
      <a className="skip" href="#main">Skip to main content</a>
      <Header />
      {/* A page opened before its code has arrived shows nothing for that moment (see lib/lazyPage.js). */}
      <main id="main"><Suspense fallback={null}><Outlet /></Suspense></main>
      <Footer />
    </VideoModalProvider>
  )
}
