import { Link } from 'react-router-dom'
import { CONTACT } from '../lib/contact.js'
import { DRIVER_STORIES_LIVE, TERMS_LIVE } from '../lib/features.js'
import { Icon } from './Icon.jsx'

const YEAR = new Date().getFullYear()
const muted = { color: '#D8D4CD' }

export default function Footer() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="about">
            <picture><source srcSet="/assets/logo-crop-420.webp" type="image/webp" /><img src="/assets/logo-crop-420.jpg" width="210" height="56" alt="FiveWheels Trucking" loading="lazy" /></picture>
            <p style={{ ...muted, maxWidth: '34ch', fontSize: '.95rem' }}>Truck dispatch for owner-operators and small fleets.</p>
            <address>
              <strong>FiveWheels Trucking</strong><br />
              {CONTACT.address.map((line) => <span key={line}>{line}<br /></span>)}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a><br />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </address>
            {/* PLACEHOLDER social URLs */}
            <div className="socials">
              <a href="#" aria-label="FiveWheels on YouTube"><Icon name="youtube" /></a>
              <a href="#" aria-label="FiveWheels on Facebook"><Icon name="facebook" /></a>
              <a href="#" aria-label="FiveWheels on Instagram"><Icon name="instagram" /></a>
              <a href="#" aria-label="FiveWheels on LinkedIn"><Icon name="linkedin" /></a>
              <a href="#" aria-label="FiveWheels on X"><Icon name="x" /></a>
            </div>
          </div>
          <div>
            <h3 className="footer-title">Services</h3>
            <ul>
              <li><Link to="/services#load-search">Load search</Link></li>
              <li><Link to="/services#rates">Rate negotiation</Link></li>
              <li><Link to="/services#vetting">Broker vetting</Link></li>
              <li><Link to="/services#paperwork">Paperwork and invoicing</Link></li>
              <li><Link to="/services#detention">Detention and TONU</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">Regions</h3>
            <ul>
              <li><Link to="/areas-we-serve#northeast">Northeast</Link></li>
              <li><Link to="/areas-we-serve#midwest">Midwest</Link></li>
              <li><Link to="/areas-we-serve#south">South</Link></li>
              <li><Link to="/areas-we-serve#west">West</Link></li>
              <li><Link to="/areas-we-serve">All lanes</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">Company</h3>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/how-it-works">How it works</Link></li>
              {DRIVER_STORIES_LIVE && <li><Link to="/driver-stories">Driver stories</Link></li>}
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/truck-dispatch-guide">Truck dispatch guide</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">Legal</h3>
            <ul>
              <li><Link to="/privacy">Privacy policy</Link></li>
              {TERMS_LIVE && <li><Link to="/terms">Terms of service</Link></li>}
            </ul>
            <p style={{ ...muted, fontSize: '.9rem', marginTop: '1rem' }}>{CONTACT.hours}</p>
          </div>
        </div>
        <div className="legal">
          <span suppressHydrationWarning>&copy; {YEAR} FiveWheels Trucking. All rights reserved.</span>
          <nav aria-label="Legal"><Link to="/privacy">Privacy</Link>{TERMS_LIVE && <Link to="/terms">Terms</Link>}</nav>
        </div>
        <p className="disclaimer">FiveWheels Trucking is a dispatch service. We are not a motor carrier or a freight broker, and we do not haul freight. Carriers keep their own operating authority and make the final decision on every load.</p>
      </div>
    </footer>
  )
}
