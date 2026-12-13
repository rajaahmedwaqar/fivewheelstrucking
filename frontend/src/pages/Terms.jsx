import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <Page
      title="Terms of Service | FiveWheels Trucking"
      description="The terms of service for using the FiveWheels Trucking website and dispatch services."
      crumbs={[['Terms of service','/terms']]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>Terms of Service</span>
</nav>
<h1>Terms of service</h1>
<p className="lead">The terms that apply when you use this website and our dispatch services. Last updated: [date].</p>
</div>
</section>
<section className="sec sec--angle s-paper">
<div className="container">
<div className="tool-note" style={{ "maxWidth": "740px", "marginBottom": "2rem" }}>
<strong>Placeholder legal text.</strong> Have a lawyer review and complete it before launch.</div>
<article className="prose">
<h2>Our service</h2>
<p>FiveWheels Trucking provides dispatch services to motor carriers. We do not own trucks, broker freight or haul loads. Carriers keep their own operating authority and decide which loads to run.</p>
<h2>Fees</h2>
<p>Fees are a percentage of gross on loads we book, as set out in your written dispatch agreement. </p>
<h2>Carrier responsibilities</h2>
<p>You are responsible for maintaining valid authority, insurance and safety compliance, and for the safe and lawful operation of your equipment.</p>
<h2>No guarantees</h2>
<p>We work to find you the best loads and rates available, but we cannot guarantee specific earnings, rates or load availability. Any sample figures on this website are for illustration only.</p>
<h2>Website use</h2>
<p>Content on this site is general information, provided as is.</p>
<h2>Changes</h2>
<p>We may update these terms. By continuing to use the site, you accept the updated terms.</p>
</article>
</div>
</section> 
    </Page>
  )
}
