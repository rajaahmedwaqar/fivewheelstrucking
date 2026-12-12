import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

export default function Pricing() {
  return (
    <Page
      title="Dispatch Pricing | FiveWheels Trucking"
      description="Simple percentage-of-gross dispatch pricing by equipment type. No contract and no setup fees."
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>Pricing</span>
</nav>
<h1>One fee. No surprises.</h1>
<p className="lead">You pay a percentage of gross on the loads we book. If we do not book it, you do not pay.</p>
<div className="badges" style={{ "marginTop": "1.6rem" }}>
<span className="badge" style={{ "background": "var(--amber)", "color": "var(--ink)", "borderColor": "var(--amber)" }}>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg> No contract</span>
<span className="badge" style={{ "background": "var(--amber)", "color": "var(--ink)", "borderColor": "var(--amber)" }}>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg> No hidden fees</span>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" aria-labelledby="pt-h">
<div className="container">
<h2 id="pt-h" className="sr">Pricing by equipment</h2>
<p className="lead" style={{ "marginBottom": "1.6rem" }}>Our fee is a percentage of the gross on each load we book.</p>
<div className="price-wrap reveal">
<table className="price" id="table">
<caption>Our fee is a percentage of the gross on each load we book.</caption>
<thead>
<tr>
<th scope="col">Equipment</th>
<th scope="col">Best for</th>
<th scope="col">Dispatch fee</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Dry van</th>
<td className="note">General freight and steady lanes</td>
<td className="pct">6%*</td>
</tr>
<tr>
<th scope="row">Reefer</th>
<td className="note">Temperature-controlled freight</td>
<td className="pct">7%*</td>
</tr>
<tr>
<th scope="row">Flatbed</th>
<td className="note">Steel, lumber, machinery and other open-deck freight</td>
<td className="pct">7%*</td>
</tr>
<tr>
<th scope="row">Hotshot</th>
<td className="note">Time-sensitive loads on smaller trailers</td>
<td className="pct">8%*</td>
</tr>
<tr>
<th scope="row">Box truck</th>
<td className="note">Local and regional delivery</td>
<td className="pct">8%*</td>
</tr>
<tr>
<th scope="row">Power only</th>
<td className="note">Drop-and-hook trailer pools</td>
<td className="pct">6%*</td>
</tr>
</tbody>
</table>
</div>
<p className="fine">*Sample percentages. Final rates to be confirmed by FiveWheels.</p>
</div>
</section>
<section className="sec sec--angle s-dark" aria-labelledby="inc-h">
<div className="container two-col">
<div>
<p className="eyebrow" style={{ "color": "var(--amber)" }}>What's included</p>
<h2 id="inc-h">Every service, <span className="u-red">one fee</span>
</h2>
<p className="lead">No add-on charges for paperwork, invoicing or support.</p>
</div>
<div className="card reveal">
<ul className="ticks" style={{ "margin": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Load search and booking</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Rate negotiation</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Broker vetting</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Paperwork and invoicing</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Detention and TONU follow-up</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>24/7 support</li>
</ul>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" aria-labelledby="pfaq-h">
<div className="container">
<div className="sec-head">
<h2 id="pfaq-h">Pricing questions</h2>
</div>
<div className="faq">
<details name="pricing-faq" open>
<summary>How much does dispatch cost?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>We charge a percentage of the gross on loads we book for you. The percentage depends on your equipment type; see the table above. There are no setup fees or hidden charges.</p>
</div>
</details>
<details name="pricing-faq">
<summary>Do I have to sign a long-term contract?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>No. You will sign a dispatch agreement that spells out the fee, but there is no long-term commitment and you can leave any time.</p>
</div>
</details>
<details name="pricing-faq">
<summary>Are there setup or monthly fees?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>No setup fees. You pay only the percentage on loads we book. </p>
</div>
</details>
<details name="pricing-faq">
<summary>What if I am not happy?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Tell your dispatcher first; most issues can be fixed with a conversation. If it still is not working, you are free to leave.</p>
</div>
</details>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Know what you will pay before you start</h2>
<p className="lead">Call a dispatcher or send your details. No contract, no setup fees.</p>
</div>
<div className="btn-row">
<Link to="/contact#start" className="btn">Request Your Free Load List <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
<a className="btn btn--outline" href="tel:+18005550100">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-phone" />
</svg> Call (800) 555-0100</a>
</div>
</div>
</section> 
    </Page>
  )
}
