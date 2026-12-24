import { CONTACT } from '../lib/contact.js'
import Page from '../components/Page.jsx'
import { serviceNode } from '../seo/schema.js'
import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <Page
      title="Truck Dispatch Services for Owner-Operators | FiveWheels"
      description="Load search, rate negotiation, broker vetting, paperwork and invoicing, detention and TONU follow-up, and 24/7 support for owner-operators and small fleets."
      crumbs={[['Services','/services']]}
      jsonLd={[serviceNode()]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>Services</span>
</nav>
<h1>Dispatch that handles the back office</h1>
<p className="lead">Six services, one dedicated dispatcher. You stay behind the wheel.</p>
</div>
</section>
<section className="sec sec--angle s-paper" id="load-search" aria-labelledby="load-search-h">
<div className="container two-col">
<div className="reveal">
<div className="card" style={{ "width": "84px", "height": "84px", "padding": "0", "display": "grid", "placeItems": "center", "background": "var(--amber)", "color": "var(--ink)", "marginBottom": "1.4rem", "transform": "skewX(-8deg)" }}>
<svg style={{ "width": "42px", "height": "42px", "transform": "skewX(8deg)" }} className="icon " aria-hidden="true" focusable="false">
<use href="#i-search" />
</svg>
</div>
<h2 id="load-search-h">Load search and booking</h2>
<p className="lead">We start with a lane profile: your equipment, preferred lanes and home time. Then we work load boards and direct broker contacts to find freight that fits.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<h3>What's included</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Your lane, equipment and home-time preferences on file</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Options sent with the rate, miles and deadhead</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Nothing booked without your approval</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-dark" id="rates" aria-labelledby="rates-h">
<div className="container two-col">
<div className="reveal">
<div className="card" style={{ "width": "84px", "height": "84px", "padding": "0", "display": "grid", "placeItems": "center", "background": "var(--amber)", "color": "var(--ink)", "marginBottom": "1.4rem", "transform": "skewX(-8deg)" }}>
<svg style={{ "width": "42px", "height": "42px", "transform": "skewX(8deg)" }} className="icon " aria-hidden="true" focusable="false">
<use href="#i-trend" />
</svg>
</div>
<h2 id="rates-h">Rate negotiation</h2>
<p className="lead">Dispatchers negotiate with brokers every day. We use that experience to push for what the lane is worth.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<h3>What's included</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>A rate floor you set, which we hold to</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Counteroffers on low rates</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Lane history to support every ask</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" id="vetting" aria-labelledby="vetting-h">
<div className="container two-col">
<div className="reveal">
<div className="card" style={{ "width": "84px", "height": "84px", "padding": "0", "display": "grid", "placeItems": "center", "background": "var(--amber)", "color": "var(--ink)", "marginBottom": "1.4rem", "transform": "skewX(-8deg)" }}>
<svg style={{ "width": "42px", "height": "42px", "transform": "skewX(8deg)" }} className="icon " aria-hidden="true" focusable="false">
<use href="#i-shield" />
</svg>
</div>
<h2 id="vetting-h">Broker vetting</h2>
<p className="lead">A load is only as good as the broker paying for it. We check before you haul.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<h3>What's included</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Authority and bond status</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Credit score and days-to-pay history</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Carrier reviews and red-flag alerts</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-dark" id="paperwork" aria-labelledby="paperwork-h">
<div className="container two-col">
<div className="reveal">
<div className="card" style={{ "width": "84px", "height": "84px", "padding": "0", "display": "grid", "placeItems": "center", "background": "var(--amber)", "color": "var(--ink)", "marginBottom": "1.4rem", "transform": "skewX(-8deg)" }}>
<svg style={{ "width": "42px", "height": "42px", "transform": "skewX(8deg)" }} className="icon " aria-hidden="true" focusable="false">
<use href="#i-doc" />
</svg>
</div>
<h2 id="paperwork-h">Paperwork and invoicing</h2>
<p className="lead">Rate cons, BOLs, PODs and invoices, handled, so you can stay focused on the road and get paid on time.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<h3>What's included</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Rate confirmation review before you sign</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Invoices sent as soon as the POD is in</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Follow-up on slow payments</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" id="detention" aria-labelledby="detention-h">
<div className="container two-col">
<div className="reveal">
<div className="card" style={{ "width": "84px", "height": "84px", "padding": "0", "display": "grid", "placeItems": "center", "background": "var(--amber)", "color": "var(--ink)", "marginBottom": "1.4rem", "transform": "skewX(-8deg)" }}>
<svg style={{ "width": "42px", "height": "42px", "transform": "skewX(8deg)" }} className="icon " aria-hidden="true" focusable="false">
<use href="#i-clock" />
</svg>
</div>
<h2 id="detention-h">Detention and TONU follow-up</h2>
<p className="lead">Waiting at the dock is lost time. We make sure it is documented and billed.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<h3>What's included</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Arrival and departure time tracking</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Detention claims filed with supporting documentation</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>TONU claims on cancelled loads</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-dark" id="support" aria-labelledby="support-h">
<div className="container two-col">
<div className="reveal">
<div className="card" style={{ "width": "84px", "height": "84px", "padding": "0", "display": "grid", "placeItems": "center", "background": "var(--amber)", "color": "var(--ink)", "marginBottom": "1.4rem", "transform": "skewX(-8deg)" }}>
<svg style={{ "width": "42px", "height": "42px", "transform": "skewX(8deg)" }} className="icon " aria-hidden="true" focusable="false">
<use href="#i-headset" />
</svg>
</div>
<h2 id="support-h">24/7 support</h2>
<p className="lead">Breakdowns and late appointments do not wait for business hours, and neither do we.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<h3>What's included</h3>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Help with breakdowns and late appointments</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Reschedules and broker issues</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>A live dispatcher, not a phone tree</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Ready to hand off the load search?</h2>
<p className="lead">Call a dispatcher or send your details. No contract, no setup fees.</p>
<p style={{ "marginTop": "1rem" }}>
<Link to="/pricing" className="link-arrow">See pricing <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</p>
</div>
<div className="btn-row">
<Link to="/contact#start" className="btn">Request Your Free Load List <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
<a className="btn btn--outline" href={CONTACT.phoneHref}>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-phone" />
</svg> Call {CONTACT.phoneDisplay}</a>
</div>
</div>
</section> 
    </Page>
  )
}
