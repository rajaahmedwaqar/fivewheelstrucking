import { CONTACT } from '../lib/contact.js'
import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'
import { ARTICLES, formatDate } from '../data/articles.js'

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
{ARTICLES.map((a, i) => (
<article className="card post-card reveal" key={a.path} style={{ "--i": String(i % 3) }}>
<div className="post-card__img">
<span>{a.category}</span>
</div>
<div className="post-card__body">
<time dateTime={a.date}>{formatDate(a.date)}</time>
<h3>
<Link to={a.path}>{a.title}</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>{a.summary}</p>
</div>
</article>
))}
</div>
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
