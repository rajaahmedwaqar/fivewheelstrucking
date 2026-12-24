import { CONTACT } from '../lib/contact.js'
import Page from '../components/Page.jsx'
import { articleNode } from '../seo/schema.js'
import { Link } from 'react-router-dom'

export default function BlogRateConfirmation() {
  return (
    <Page
      title="How to Read a Rate Confirmation Before You Sign | FiveWheels"
      description="A line-by-line check of the rate confirmation: rate, accessorials, detention, payment terms and the clauses that cost carriers money."
      crumbs={[['Blog','/blog'],['Rate confirmations','/blog/how-to-read-a-rate-confirmation']]}
      ogType="article"
      jsonLd={[articleNode({ path: '/blog/how-to-read-a-rate-confirmation', headline: 'How to read a rate confirmation before you sign it', description: 'A line-by-line check of the rate confirmation: rate, accessorials, detention, payment terms and the clauses that cost carriers money.', datePublished: '2026-12-04' })]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<Link to="/blog">Blog</Link>
<span aria-hidden="true">/</span>
<span>Rate confirmations</span>
</nav>
<h1 style={{ "maxWidth": "18ch" }}>How to read a rate confirmation before you sign it</h1>
<div className="post-meta">
<span>Carrier tips</span>
<time dateTime="2026-12-04">Dec 4, 2026</time>
<span>2 min read</span>
<span>By the FiveWheels dispatch team</span>
</div>
</div>
</section>
<section className="sec sec--angle s-paper">
<div className="container">
<article className="prose">
<p className="lead">A rate confirmation is a contract. Sign it without reading and a good-looking load can turn into a bad week. Here is what to check, in order.</p>
<nav className="toc" aria-label="In this article">
<strong>In this article</strong>
<ol>
<li>
<a href="#rate">The rate and the miles</a>
</li>
<li>
<a href="#accessorials">Accessorials and detention</a>
</li>
<li>
<a href="#payment">Payment terms</a>
</li>
<li>
<a href="#clauses">Clauses to question</a>
</li>
</ol>
</nav>
<h2 id="rate">The rate and the miles</h2>
<p>Confirm the total rate, whether it is flat or per mile, and the mileage the broker is using. Run your own mileage. On a short haul, a few miles of difference moves your rate per mile more than you would expect.</p>
<h2 id="accessorials">Accessorials and detention</h2>
<p>Look for detention terms, layover pay, TONU, lumper reimbursement and stop-off fees. If detention is not listed, ask for it before you sign, not after four hours at the dock. Ask:</p>
<ul>
<li>How many free hours do I get at each stop?</li>
<li>What is the hourly detention rate?</li>
<li>Who approves lumper fees, and when?</li>
</ul>
<h2 id="payment">Payment terms</h2>
<p>Check days-to-pay, required documents and where to send them. If you factor, confirm the broker can pay your factoring company and that your notice of assignment is on file. If anything on the rate con differs from what you agreed by phone, get it corrected in writing before you sign.</p>
<h2 id="clauses">Clauses to question</h2>
<p>Be wary of language that lets a broker cut the rate after delivery, bars you from re-brokering, or lets the broker charge you back under vague conditions. If something is unclear, ask your dispatcher.</p>
<p>
<em>This article is general information, not legal advice.</em>
</p>
</article>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Want a dispatcher to review your next rate con?</h2>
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
