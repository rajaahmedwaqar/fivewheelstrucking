import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

export default function Blog() {
  return (
    <Page
      title="Trucking & Dispatch Tips for Owner-Operators | FiveWheels Blog"
      description="Practical advice for owner-operators and small fleets on rates, paperwork, broker vetting, detention pay and more."
      crumbs={[['Blog','/blog']]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>Blog</span>
</nav>
<h1>Road-tested know-how</h1>
<p className="lead">Practical advice for owner-operators and small fleets on rates, paperwork, brokers and the road. </p>
</div>
</section>
<section className="sec sec--angle s-paper" aria-labelledby="bl-h">
<div className="container">
<h2 id="bl-h" className="sr">Latest articles</h2>
<div className="grid g3">
<article className="card post-card reveal" id="p1" style={{ "--i": "0" }}>
<div className="post-card__img">
<span>Carrier tips</span>
</div>
<div className="post-card__body">
<time>Dec 4, 2026</time>
<h3>
<Link to="/blog/how-to-read-a-rate-confirmation">How to read a rate confirmation before you sign it</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>The details that decide whether a load actually pays, checked line by line.</p>
</div>
</article>
<article className="card post-card reveal" id="p2" style={{ "--i": "1" }}>
<div className="post-card__img">
<span>Paperwork</span>
</div>
<div className="post-card__body">
<time>Nov 20, 2026</time>
<h3>
<Link to="/blog#p2">Detention pay: what to log and when to ask</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>Timestamps win detention claims. Log these five things at every stop.</p>
</div>
</article>
<article className="card post-card reveal" id="p3" style={{ "--i": "2" }}>
<div className="post-card__img">
<span>Rates</span>
</div>
<div className="post-card__body">
<time>Nov 6, 2026</time>
<h3>
<Link to="/blog#p3">Spot rates vs. contract freight for small carriers</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>When chasing the spot market pays off, and when it does not.</p>
</div>
</article>
<article className="card post-card reveal" id="p4" style={{ "--i": "0" }}>
<div className="post-card__img">
<span>New authority</span>
</div>
<div className="post-card__body">
<time>Oct 22, 2026</time>
<h3>
<Link to="/blog#p4">The new-authority checklist: your first 30 days</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>What to set up before you book your first load.</p>
</div>
</article>
<article className="card post-card reveal" id="p5" style={{ "--i": "1" }}>
<div className="post-card__img">
<span>Broker vetting</span>
</div>
<div className="post-card__body">
<time>Oct 9, 2026</time>
<h3>
<Link to="/blog#p5">Five signs a broker is a bad bet</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>Slow pay, vague rate cons and other red flags worth walking away from.</p>
</div>
</article>
<article className="card post-card reveal" id="p6" style={{ "--i": "2" }}>
<div className="post-card__img">
<span>Operations</span>
</div>
<div className="post-card__body">
<time>Sep 25, 2026</time>
<h3>
<Link to="/blog#p6">Winter lanes: planning loads when weather bites</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>How to plan and price loads when snow and ice slow everyone down.</p>
</div>
</article>
</div>
<p className="fine">Sample article list. Publish these articles or remove them before launch.</p>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Want loads, not just advice?</h2>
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
