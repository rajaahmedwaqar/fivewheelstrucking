import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CONTACT, NAV } from '../lib/contact.js'
import { IconSprite } from './Icon.jsx'

export default function Header() {
  const { pathname } = useLocation()
  // The menu is open only for the route it was opened on, so navigating closes it without an effect.
  const [openAt, setOpenAt] = useState(null)
  const open = openAt === pathname
  const section = pathname.startsWith('/blog-') ? '/blog' : pathname

  // Close the mobile menu on Escape and when the desktop breakpoint is reached.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpenAt(null) }
    const mq = window.matchMedia('(min-width:1120px)')
    const onMq = (e) => { if (e.matches) setOpenAt(null) }
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq) }
  }, [])

  const links = NAV.map(([to, label]) => (
    <Link key={to} to={to} aria-current={to === section ? 'page' : undefined}>{label}</Link>
  ))

  return (
    <header id="site-header">
      <IconSprite />
      <div className="announce">
        <div className="container">
          <p className="announce__msg" style={{ margin: 0 }}>
            <span className="pulse" aria-hidden="true"></span>
            <span>Now accepting owner-operators <span className="long">and small fleets</span></span>
          </p>
          <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
        </div>
      </div>
      <div className="site-header">
        <div className="container">
          <Link className="brand" to="/" aria-label="FiveWheels Trucking — home">
            <img src="/assets/logo-crop.jpg" width="190" height="50" alt="FiveWheels Trucking" />
          </Link>
          <nav className="nav" aria-label="Primary">{links}</nav>
          <div className="header-cta">
            <Link className="btn" to="/contact#start">Get Started</Link>
            <button
              className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu"
              onClick={() => setOpenAt(open ? null : pathname)}
            ><span></span></button>
          </div>
        </div>
      </div>
      <nav className={'mobile-nav' + (open ? ' open' : '')} id="mobile-nav" aria-label="Mobile">
        {links}
        <Link className="btn" to="/contact#start">Get Started</Link>
      </nav>
    </header>
  )
}
