import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

// Shown for any address that is not a real page. The static host (or Express in production) serves the prerendered
// 404.html with a real 404 status, so search engines drop these URLs instead of indexing them as copies of the home page.
export default function NotFound() {
  return (
    <Page title="Page not found | FiveWheels Trucking" description="This page could not be found. Use the links to find truck dispatch services, pricing or to contact a FiveWheels dispatcher." noindex noCanonical>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow" style={{ color: 'var(--amber)' }}>Error 404</p>
          <h1>That page is off the route</h1>
          <p className="lead">The page you were looking for does not exist or has moved. Here is where most visitors want to go.</p>
          <div className="btn-row" style={{ marginTop: '1.6rem' }}>
            <Link to="/" className="btn">Back to the home page</Link>
            <Link to="/contact#start" className="btn btn--outline">Talk to a dispatcher</Link>
          </div>
        </div>
      </section>
      <section className="sec sec--angle s-paper" aria-labelledby="nf-h">
        <div className="container">
          <h2 id="nf-h">Popular pages</h2>
          <ul className="ticks">
            <li><Link to="/services">Truck dispatch services</Link></li>
            <li><Link to="/pricing">Dispatch pricing</Link></li>
            <li><Link to="/how-it-works">How carrier setup works</Link></li>
            <li><Link to="/truck-dispatch-guide">What is truck dispatch? A guide for owner-operators</Link></li>
            <li><Link to="/faq">Frequently asked questions</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </div>
      </section>
    </Page>
  )
}
