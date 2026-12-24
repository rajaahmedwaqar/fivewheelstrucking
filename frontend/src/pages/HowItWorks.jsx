import { CONTACT } from '../lib/contact.js'
import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

export default function HowItWorks() {
  return (
    <Page
      title="How Truck Dispatch Works: Carrier Setup in 4 Steps | FiveWheels"
      description="Four steps from first call to first load. See what paperwork you need and how setup works for owner-operators, small fleets and new authorities."
      crumbs={[['How it works','/how-it-works']]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>How it works</span>
</nav>
<h1>Carrier setup in four steps</h1>
<p className="lead">Most carriers are ready to start booking within days. Here is what to expect. </p>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="st-h">
<div className="container">
<h2 id="st-h" className="sr">The four steps</h2>
<ol className="steps" style={{ "listStyle": "none" }}>
<li className="step reveal">
<span className="step__n" aria-hidden="true">1</span>
<h3>Tell us how you run</h3>
<p>We start with a call about your equipment, lanes, rate floor and home time. The result is a search built around what you actually want to haul.</p>
</li>
<li className="step reveal" style={{ "--i": "1" }}>
<span className="step__n" aria-hidden="true">2</span>
<h3>Send your carrier documents</h3>
<p>You send the documents on the checklist below. We handle onboarding with brokers so you do not fill out the same packet again and again.</p>
</li>
<li className="step reveal" style={{ "--i": "2" }}>
<span className="step__n" aria-hidden="true">3</span>
<h3>Review your options</h3>
<p>We send load options with the rate, miles and details. You review each one and approve the loads you want. Nothing is booked without your yes.</p>
</li>
<li className="step reveal" style={{ "--i": "3" }}>
<span className="step__n" aria-hidden="true">4</span>
<h3>Drive. We handle the back office.</h3>
<p>We send paperwork, invoice, follow up on payment and plan your next load while you are on the road.</p>
</li>
</ol>
</div>
</section>
<section className="sec sec--angle s-dark" id="owner-operator" aria-labelledby="owner-operator-h">
<div className="container two-col">
<div className="reveal">
<span className="tag" style={{ "display": "inline-block", "background": "var(--amber)", "color": "var(--ink)", "padding": ".3rem .7rem", "borderRadius": "8px", "fontSize": ".75rem", "letterSpacing": ".12em", "textTransform": "uppercase", "marginBottom": "1rem" }}>Owner-operators</span>
<h2 id="owner-operator-h">You run the truck. We run the search.</h2>
<p className="lead">You operate under your own authority and want better freight with less hassle.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<ul className="ticks" style={{ "margin": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Choose your lanes and home time</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Set a rate floor we hold to</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Approve every load</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Work with one dedicated dispatcher</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" id="small-fleet" aria-labelledby="small-fleet-h">
<div className="container two-col">
<div className="reveal">
<span className="tag" style={{ "display": "inline-block", "background": "var(--amber)", "color": "var(--ink)", "padding": ".3rem .7rem", "borderRadius": "8px", "fontSize": ".75rem", "letterSpacing": ".12em", "textTransform": "uppercase", "marginBottom": "1rem" }}>Small fleets</span>
<h2 id="small-fleet-h">Dispatch for every truck</h2>
<p className="lead">Two to twenty trucks, and no need to build a dispatch office.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<ul className="ticks" style={{ "margin": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Preferences set truck by truck and driver by driver</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>One point of contact for the fleet</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Consolidated reporting and invoicing</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Room to add trucks as you grow</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-dark" id="new-authority" aria-labelledby="new-authority-h">
<div className="container two-col">
<div className="reveal">
<span className="tag" style={{ "display": "inline-block", "background": "var(--amber)", "color": "var(--ink)", "padding": ".3rem .7rem", "borderRadius": "8px", "fontSize": ".75rem", "letterSpacing": ".12em", "textTransform": "uppercase", "marginBottom": "1rem" }}>New authorities</span>
<h2 id="new-authority-h">Start with realistic expectations</h2>
<p className="lead">New MC numbers face extra hurdles with brokers and insurers. We help you clear them and tell you honestly what to expect.</p>
</div>
<div className="card reveal" style={{ "--i": "1" }}>
<ul className="ticks" style={{ "margin": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Broker packet and onboarding help</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Insurance and factoring guidance</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Realistic expectations for your first loads</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>A rate floor from day one</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" aria-labelledby="doc-h">
<div className="container two-col">
<div>
<p className="eyebrow">Carrier setup checklist</p>
<h2 id="doc-h">What to have <span className="u-red">ready</span>
</h2>
<p className="lead">Missing something? Tell your dispatcher and we will help you get it.</p>
</div>
<div className="card reveal">
<ul className="ticks" style={{ "margin": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>MC authority letter (or your application status)</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>W-9</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Certificate of insurance (COI)</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Notice of assignment, if you use a factoring company</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Driver's license, plus truck and trailer information</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Signed dispatch agreement</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Start your carrier setup</h2>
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
