import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { VideoModalProvider } from './VideoModal.jsx'
import useSiteEffects from '../hooks/useSiteEffects.js'

export default function Layout() {
  const { pathname, hash } = useLocation()
  useSiteEffects(pathname)

  // Each original page was a fresh page load: start at the top, or at the #anchor if there is one.
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    const t = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (t) { t.scrollIntoView(); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }) }
  }, [pathname, hash])

  return (
    <VideoModalProvider>
      <a className="skip" href="#main">Skip to main content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </VideoModalProvider>
  )
}
