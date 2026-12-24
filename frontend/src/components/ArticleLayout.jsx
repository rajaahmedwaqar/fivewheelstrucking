import { Link } from 'react-router-dom'
import Page from './Page.jsx'
import { Icon } from './Icon.jsx'
import { articleNode } from '../seo/schema.js'
import { formatDate } from '../data/articles.js'
import { CONTACT } from '../lib/contact.js'

// Shared frame for a blog article, matching the first article's page: hero with breadcrumb and meta line,
// the article body with an "In this article" list, then the standard call-to-action band.
//   article  an entry from src/data/articles.js
//   lead     the opening paragraph
//   toc      [[sectionId, label], ...] for the "In this article" list
//   cta      the heading of the closing call-to-action band
export default function ArticleLayout({ article: a, lead, toc, cta, children }) {
  return (
    <Page
      title={a.seoTitle}
      description={a.description}
      crumbs={[['Blog', '/blog'], [a.crumb, a.path]]}
      ogType="article"
      jsonLd={[articleNode({ path: a.path, headline: a.title, description: a.description, datePublished: a.date })]}
    >
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span>{a.crumb}</span>
          </nav>
          <h1 style={{ maxWidth: '18ch' }}>{a.title}</h1>
          <div className="post-meta">
            <span>{a.category}</span>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
            <span>{a.readMin} min read</span>
            <span>By the FiveWheels dispatch team</span>
          </div>
        </div>
      </section>

      <section className="sec sec--angle s-paper">
        <div className="container">
          <article className="prose">
            <p className="lead">{lead}</p>
            <nav className="toc" aria-label="In this article">
              <strong>In this article</strong>
              <ol>
                {toc.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
              </ol>
            </nav>
            {children}
          </article>
        </div>
      </section>

      <section className="sec sec--angle s-steel" aria-labelledby="band-h">
        <div className="container cta" style={{ alignItems: 'center' }}>
          <div>
            <h2 id="band-h">{cta}</h2>
            <p className="lead">Call a dispatcher or send your details. No contract, no setup fees.</p>
          </div>
          <div className="btn-row">
            <Link to="/contact#start" className="btn">Request Your Free Load List <Icon name="arrow" /></Link>
            <a className="btn btn--outline" href={CONTACT.phoneHref}><Icon name="phone" /> Call {CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </Page>
  )
}

// A list of tick boxes the reader can check off while reading (nothing is saved).
export function Checklist({ items }) {
  return (
    <ul className="checklist">
      {items.map((item, i) => (
        <li key={i}><label><input type="checkbox" /><span>{item}</span></label></li>
      ))}
    </ul>
  )
}

// A link to a source outside the site.
export function Source({ href, children }) {
  return <p className="source"><strong>Source:</strong> <a href={href} target="_blank" rel="noopener noreferrer">{children}</a></p>
}
