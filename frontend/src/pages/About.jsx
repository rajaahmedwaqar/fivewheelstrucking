import { CONTACT } from '../lib/contact.js'
import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <Page
      title="About FiveWheels: A Dispatch Service That Works for Carriers"
      description="FiveWheels Trucking is a dispatch service for owner-operators and small fleets. We find loads, negotiate rates and handle the back office. We do not haul freight."
      crumbs={[['About','/about']]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>About</span>
</nav>
<h1>A dispatch partner that works for the carrier</h1>
<p className="lead">FiveWheels is a dispatch service for carriers. We do not own trucks or haul freight. We work for the people who do.</p>
</div>
</section>
<section className="sec sec--angle s-paper" aria-labelledby="not-h">
<div className="container two-col">
<div>
<h2 id="not-h">What we are, <span className="u-red">and what we are not</span>
</h2>
</div>
<div className="card reveal">
<h3>We are</h3>
<ul className="ticks" style={{ "margin": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>A dispatch service for carriers</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Your back office for loads, rates and paperwork</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Paid only when you get paid</li>
</ul>
<hr style={{ "border": "0", "borderTop": "1px solid var(--line-light)", "margin": "1.2rem 0" }} />
<h3>We are not</h3>
<ul className="ticks" style={{ "margin": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-x" />
</svg>A motor carrier, freight broker or shipper</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-x" />
</svg>Hauling your freight</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-x" />
</svg>Holding your cargo or your money</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-dark" aria-labelledby="val-h">
<div className="container">
<div className="sec-head">
<h2 id="val-h">What we <span className="u-red">stand for</span>
</h2>
</div>
<div className="grid g4">
<article className="card reveal">
<h3>You decide</h3>
<p className="muted">We never force a load. You approve every one.</p>
</article>
<article className="card reveal" style={{ "--i": "1" }}>
<h3>Straight talk</h3>
<p className="muted">We tell you what a lane pays, what to expect, and when a load is not worth taking.</p>
</article>
<article className="card reveal" style={{ "--i": "2" }}>
<h3>Always reachable</h3>
<p className="muted">Breakdowns and broker problems do not wait for business hours. Our dispatch desk is open 24/7.</p>
</article>
<article className="card reveal" style={{ "--i": "3" }}>
<h3>Your authority, your relationships</h3>
<p className="muted">You keep your MC, your insurance and your broker relationships.</p>
</article>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" aria-labelledby="st-h">
<div className="container two-col">
<div className="reveal">
<p className="eyebrow">Our story</p>
<h2 id="st-h">Why we started <span className="u-red">FiveWheels</span>
</h2>
</div>
<div className="reveal">
<p className="lead">FiveWheels was built on a simple idea: carriers earn more when someone who knows the market handles the load hunting and the paperwork.</p>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="team-h">
<div className="container">
<div className="sec-head">
<h2 id="team-h">Meet your <span className="u-red">dispatchers</span>
</h2>
<p className="lead">Photo, name, role and years in dispatching. Placeholder: add real names, roles and photos.</p>
</div>
<div className="grid g3">
<article className="card reveal">
<h3>Dispatcher name</h3>
<p className="muted">Role · Years in dispatching</p>
</article>
<article className="card reveal" style={{ "--i": "1" }}>
<h3>Dispatcher name</h3>
<p className="muted">Role · Years in dispatching</p>
</article>
<article className="card reveal" style={{ "--i": "2" }}>
<h3>Dispatcher name</h3>
<p className="muted">Role · Years in dispatching</p>
</article>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Let's talk about your truck</h2>
<p className="lead">Call a dispatcher or send your details. No contract, no setup fees.</p>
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
