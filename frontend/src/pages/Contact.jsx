import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'
import LeadForm from '../forms/LeadForm.jsx'

export default function Contact() {
  return (
    <Page
      title="Contact FiveWheels: Talk to a Truck Dispatcher"
      description="Talk to a FiveWheels dispatcher about load booking, rate negotiation and back-office support. Call, email or request your free load list."
      crumbs={[['Contact','/contact']]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>Contact</span>
</nav>
<h1>Talk to a dispatcher</h1>
<p className="lead">Call now, or send your details and we will call you.</p>
</div>
</section>
<section className="sec sec--angle s-steel" id="start" aria-labelledby="c-h">
<div className="container cta">
<div>
<h2 id="c-h">Get in touch</h2>
<a className="phone-big" href="tel:+18005550100">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-phone" />
</svg> (800) 555-0100</a>
<ul className="ticks" style={{ "marginTop": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-mail" />
</svg>
<a href="mailto:dispatch@fivewheelstrucking.example">dispatch@fivewheelstrucking.example</a>
</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-pin" />
</svg>123 Freight Way, Suite 100, City, ST 00000</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-clock" />
</svg>Dispatch desk: open 24/7</li>
</ul>
<p className="fine">PLACEHOLDER contact details. Replace with client data.</p>
</div>
<div>
<LeadForm variant="contact" />
</div>
</div>
</section> 
    </Page>
  )
}
